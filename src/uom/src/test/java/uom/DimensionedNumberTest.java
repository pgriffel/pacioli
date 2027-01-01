/*
 * Copyright 2027 Paul Griffioen
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in
 * all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */

package uom;

import static org.junit.jupiter.api.Assertions.*;

import java.math.BigDecimal;

import org.junit.jupiter.api.Test;

class DimensionedNumberTest {

    @Test
    void testMultiplyNumbersAndUnits() {
        SIBase meter = new SIBase("meter", "m");
        Unit<SIBase> length = Unit.from(meter);
        DimensionedNumber<SIBase> twoMeters = new DimensionedNumber<>(BigDecimal.valueOf(2), length);
        DimensionedNumber<SIBase> threeMeters = new DimensionedNumber<>(BigDecimal.valueOf(3), length);

        DimensionedNumber<SIBase> result = twoMeters.multiply(threeMeters);

        assertEquals(BigDecimal.valueOf(6), result.factor());
        assertEquals(new Fraction(2), result.unit().power(meter));
        assertEquals("6 m^2", result.pretty());
    }

    @Test
    void testDivideProducesReciprocalUnit() {
        SIBase meter = new SIBase("meter", "m");
        SIBase second = new SIBase("second", "s");

        DimensionedNumber<SIBase> velocity = new DimensionedNumber<>(BigDecimal.valueOf(6),
                Unit.<SIBase>from(meter).multiply(Unit.from(second).reciprocal()));

        DimensionedNumber<SIBase> time = new DimensionedNumber<>(BigDecimal.valueOf(2), Unit.from(second));

        DimensionedNumber<SIBase> result = velocity.divide(time);

        assertEquals(0, result.factor().compareTo(BigDecimal.valueOf(3)));
        assertEquals(Fraction.ONE, result.unit().power(meter));
        assertEquals(new Fraction(-2), result.unit().power(second));
    }

    @Test
    void testRaiseIntegerPower() {
        SIBase meter = new SIBase("meter", "m");
        Unit<SIBase> length = Unit.from(meter);
        DimensionedNumber<SIBase> oneMeter = new DimensionedNumber<>(BigDecimal.valueOf(4), length);

        DimensionedNumber<SIBase> area = oneMeter.raise(new Fraction(2));

        assertEquals(BigDecimal.valueOf(16), area.factor());
        assertEquals(new Fraction(2), area.unit().power(meter));
        assertEquals("16 m^2", area.pretty());
    }

    @Test
    void testReciprocal() {
        SIBase meter = new SIBase("meter", "m");
        DimensionedNumber<SIBase> number = new DimensionedNumber<>(BigDecimal.valueOf(5),
                Unit.from(meter));

        DimensionedNumber<SIBase> reciprocal = number.reciprocal();

        assertEquals(0, reciprocal.factor().compareTo(new BigDecimal("0.2")));
        assertEquals(new Fraction(-1), reciprocal.unit().power(meter));
    }

    @Test
    void testToTextUsesPrettyUnit() {
        SIBase meter = new SIBase("meter", "m");
        DimensionedNumber<SIBase> number = new DimensionedNumber<>(BigDecimal.valueOf(2), Unit.from(meter));

        assertEquals("2 m", number.pretty());
    }

    @Test
    void testMultiplyByBigDecimalScalesFactor() {
        SIBase meter = new SIBase("meter", "m");
        Unit<SIBase> length = Unit.from(meter);
        DimensionedNumber<SIBase> oneMeter = new DimensionedNumber<>(BigDecimal.valueOf(2), length);

        DimensionedNumber<SIBase> scaled = oneMeter.multiply(BigDecimal.valueOf(5));

        assertEquals(BigDecimal.valueOf(10), scaled.factor());
        assertEquals(length, scaled.unit());
    }

    @Test
    void testReduceUsesUnitReducer() {
        SIBase kiloMeter = new SIBase("meter", "m", new Prefix("k", BigDecimal.valueOf(1000)));
        DimensionedNumber<SIBase> number = new DimensionedNumber<>(BigDecimal.valueOf(2), Unit.from(kiloMeter));

        DimensionedNumber<SIBase> reduced = number.reduce(SIBase::reduce);

        assertEquals(0, reduced.factor().compareTo(BigDecimal.valueOf(2000)));
        assertEquals(Fraction.ONE, reduced.unit().power(new SIBase("meter", "m")));
    }

    @Test
    void testRaiseFractionalPower() {
        SIBase meter = new SIBase("meter", "m");
        DimensionedNumber<SIBase> number = new DimensionedNumber<>(BigDecimal.valueOf(16), Unit.from(meter));

        DimensionedNumber<SIBase> result = number.raise(new Fraction(1, 2));

        assertEquals(0, result.factor().compareTo(BigDecimal.valueOf(4)));
        assertEquals(new Fraction(1, 2), result.unit().power(meter));
    }

    @Test
    void testDefaultConstructorCreatesDimensionlessOne() {
        DimensionedNumber<SIBase> one = new DimensionedNumber<>();

        assertEquals(BigDecimal.ONE, one.factor());
        assertEquals(Unit.one(), one.unit());
    }
}
