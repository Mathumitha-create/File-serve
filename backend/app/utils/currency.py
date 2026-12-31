from decimal import Decimal, InvalidOperation

UNIT_FACTORS = {"rupees": Decimal(1), "lakhs": Decimal(100000), "crores": Decimal(10000000)}


def decimal_value(value):
    if value is None or isinstance(value, bool) or not isinstance(value, (int, float, str, Decimal)):
        return None
    try:
        result = Decimal(str(value))
        return result if result.is_finite() else None
    except InvalidOperation:
        return None


def percentage(numerator, denominator):
    if numerator is None or denominator is None or denominator == 0:
        return None
    return numerator / denominator * Decimal(100)


def exact(value):
    return None if value is None else format(value, "f")
