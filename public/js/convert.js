const Name = $("h1").data("name");

const $num1 = $("#num1");
const $num2 = $("#num2");
const $sel1 = $("#sel1");
const $sel2 = $("#sel2");

const UNIT_PLACEHOLDER = "Select a unit";
const VALUE_PLACEHOLDER = "Enter value";

function selectedUnit($select) {
    const value = $select.val();
    return value && value !== "0" ? value : null;
}

function formatValue(value) {
    const num = Number(value);
    if (!isFinite(num)) return "";
    if (num === 0) return "0";
    const abs = Math.abs(num);
    if (abs >= 1e12 || abs < 1e-9) return num.toExponential(6);
    return String(parseFloat(num.toPrecision(12)));
}

function syncAvailability() {
    $sel1.find("option:not([value='0'])").removeAttr("disabled");
    $sel2.find("option:not([value='0'])").removeAttr("disabled");

    const from = selectedUnit($sel1);
    const to = selectedUnit($sel2);

    if (from) $sel2.find('option[value="' + from + '"]').attr("disabled", "disabled");
    if (to) $sel1.find('option[value="' + to + '"]').attr("disabled", "disabled");
}

function syncInputState() {
    if (selectedUnit($sel1)) {
        $num1.removeAttr("readonly").attr("placeholder", VALUE_PLACEHOLDER);
    } else {
        $num1.attr("readonly", "readonly").attr("placeholder", UNIT_PLACEHOLDER);
    }

    if (selectedUnit($sel2)) {
        $num2.removeAttr("readonly").attr("placeholder", VALUE_PLACEHOLDER);
    } else {
        $num2.attr("readonly", "readonly").attr("placeholder", UNIT_PLACEHOLDER);
    }
}

function convertFrom() {
    const from = selectedUnit($sel1);
    const to = selectedUnit($sel2);
    if (!from || !to) return;

    const value = $num1.val();
    if (value === "") {
        $num2.val("");
        return;
    }

    $num2.val(formatValue(calculate(value, from, to)));
}

function convertTo() {
    const from = selectedUnit($sel2);
    const to = selectedUnit($sel1);
    if (!from || !to) return;

    const value = $num2.val();
    if (value === "") {
        $num1.val("");
        return;
    }

    $num1.val(formatValue(calculate(value, from, to)));
}

$sel1.on("change", function () {
    syncAvailability();
    syncInputState();
    convertFrom();
});

$sel2.on("change", function () {
    syncAvailability();
    syncInputState();
    convertFrom();
});

$num1.on("input", convertFrom);
$num2.on("input", convertTo);

$("#swap").on("click", function () {
    const from = $sel1.val() || "0";
    const to = $sel2.val() || "0";
    const valueFrom = $num1.val();
    const valueTo = $num2.val();

    $sel1.val(to);
    $sel2.val(from);
    $num1.val(valueTo);
    $num2.val(valueFrom);

    syncAvailability();
    syncInputState();
    convertFrom();
});

$("#reset").on("click", function () {
    $sel1.val("0");
    $sel2.val("0");
    $num1.val("");
    $num2.val("");
    syncAvailability();
    syncInputState();
});

$("#copy").on("click", function () {
    const value = $num2.val();
    if (!value) return;

    const button = $(this);
    const done = function () {
        button.addClass("copied").html('<i class="fa-solid fa-check"></i> Copied');
        clearTimeout(button.data("copyTimer"));
        button.data("copyTimer", setTimeout(function () {
            button.removeClass("copied").html('<i class="fa-solid fa-copy"></i> Copy');
        }, 1600));
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(done).catch(function () {
            fallbackCopy(value, done);
        });
    } else {
        fallbackCopy(value, done);
    }
});

function fallbackCopy(value, done) {
    const $temp = $("<textarea>")
        .val(value)
        .css({ position: "fixed", top: "-1000px", opacity: 0 })
        .appendTo("body");

    $temp[0].select();
    try {
        if (document.execCommand("copy")) done();
    } catch (error) { }
    $temp.remove();
}

function calculate(v, o1, o2) {
    if (o1 === o2) return Number(v);

    let v2 = 0;

    if (Name == "Length") {
        if (o1 == 1) {
            if (o2 == 2) v2 = Number(bigDecimal.divide(v, "100"));
            else if (o2 == 3) v2 = Number(bigDecimal.multiply(v, "0.032808399"));
            else if (o2 == 4) v2 = Number(bigDecimal.multiply(v, "0.393700787"));
            return v2;
        }
        else if (o1 == 2) {
            if (o2 == 1) v2 = Number(bigDecimal.multiply(v, "100"));
            else if (o2 == 3) v2 = Number(bigDecimal.multiply(v, "3.2808399"));
            else if (o2 == 4) v2 = Number(bigDecimal.multiply(v, "39.3700787"));
            return v2;
        }
        else if (o1 == 3) {
            if (o2 == 1) v2 = Number(bigDecimal.divide(v, "0.032808399"));
            else if (o2 == 2) v2 = Number(bigDecimal.divide(v, "3.2808399"));
            else if (o2 == 4) v2 = Number(bigDecimal.multiply(v, "12"));
            return v2;
        }
        else if (o1 == 4) {
            if (o2 == 1) v2 = Number(bigDecimal.divide(v, "0.393700787"));
            else if (o2 == 2) v2 = Number(bigDecimal.divide(v, "39.3700787"));
            else if (o2 == 3) v2 = Number(bigDecimal.divide(v, "12"));
            return v2;
        }
    }
    else if (Name == "Weight") {
        if (o1 == 1) {
            if (o2 == 2) v2 = Number(bigDecimal.divide(v, "1000"));
            else if (o2 == 3) v2 = Number(bigDecimal.multiply(v, "0.0022046226"));
            else if (o2 == 4) v2 = Number(bigDecimal.multiply(v, "0.0352739619"));
            return v2;
        }
        else if (o1 == 2) {
            if (o2 == 1) v2 = Number(bigDecimal.multiply(v, "1000"));
            else if (o2 == 3) v2 = Number(bigDecimal.multiply(v, "2.2046226218"));
            else if (o2 == 4) v2 = Number(bigDecimal.multiply(v, "35.2739619496"));
            return v2;
        }
        else if (o1 == 3) {
            if (o2 == 1) v2 = Number(bigDecimal.divide(v, "0.0022046226"));
            else if (o2 == 2) v2 = Number(bigDecimal.divide(v, "2.2046226218"));
            else if (o2 == 4) v2 = Number(bigDecimal.multiply(v, "16"));
            return v2;
        }
        else if (o1 == 4) {
            if (o2 == 1) v2 = Number(bigDecimal.divide(v, "0.0352739619"));
            else if (o2 == 2) v2 = Number(bigDecimal.divide(v, "35.2739619496"));
            else if (o2 == 3) v2 = Number(bigDecimal.divide(v, "16"));
            return v2;
        }
    }
    else if (Name == "Temperature") {
        if (o1 == 1) {
            if (o2 == 2) v2 = Number(bigDecimal.add(bigDecimal.multiply(v, "1.8"), "32"));
            else if (o2 == 3) v2 = Number(bigDecimal.add(v, "273.15"));
            return v2;
        }
        else if (o1 == 2) {
            if (o2 == 1) v2 = Number(bigDecimal.divide(bigDecimal.multiply(bigDecimal.subtract(v, "32"), "5"), "9"));
            else if (o2 == 3) v2 = Number(bigDecimal.divide(bigDecimal.multiply(bigDecimal.add(v, "459.67"), "5"), "9"));
            return v2;
        }
        else if (o1 == 3) {
            if (o2 == 1) v2 = Number(bigDecimal.subtract(v, "273.15"));
            else if (o2 == 2) v2 = Number(bigDecimal.subtract(bigDecimal.multiply(v, "1.8"), "459.67"));
            return v2;
        }
    }
    else if (Name == "Speed") {
        if (o1 == 1) {
            if (o2 == 2) v2 = Number(bigDecimal.divide(bigDecimal.multiply(v, "1000"), "3600"));
            else if (o2 == 3) v2 = Number(bigDecimal.multiply(v, "0.6213711922"));
            return v2;
        }
        else if (o1 == 2) {
            if (o2 == 1) v2 = Number(bigDecimal.divide(bigDecimal.multiply(v, "3600"), "1000"));
            else if (o2 == 3) v2 = Number(bigDecimal.multiply(v, "2.2369362921"));
            return v2;
        }
        else if (o1 == 3) {
            if (o2 == 1) v2 = Number(bigDecimal.divide(v, "0.6213711922"));
            else if (o2 == 2) v2 = Number(bigDecimal.divide(v, "2.2369362921"));
            return v2;
        }
    }
}
