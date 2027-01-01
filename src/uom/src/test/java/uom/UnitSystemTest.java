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

class UnitSystemTest {

    @Test
    void testAddAndLookupPrefix() {
        UnitSystem<SIBase> system = new UnitSystem<>();
        Prefix kilo = new Prefix("k", BigDecimal.valueOf(1000));

        system.addPrefix("k", kilo);

        assertTrue(system.containsPrefix("k"));
        assertEquals(kilo, system.lookupPrefix("k").get());
        assertEquals("k", system.lookupPrefix("k").get().symbol());
    }

    @Test
    void testLookupPrefixMissingThrows() {
        UnitSystem<SIBase> system = new UnitSystem<>();
        assertTrue(system.lookupPrefix("x").isEmpty());
    }

    @Test
    void testAddAndLookupBase() {
        UnitSystem<SIBase> system = new UnitSystem<>();
        SIBase meter = new SIBase("meter", "m");

        system.addBase("meter", meter);

        assertTrue(system.containsBase("meter"));
        assertEquals(meter, system.lookupBase("meter").get());
    }

    @Test
    void testBaseNamesContainsAddedBase() {
        UnitSystem<SIBase> system = new UnitSystem<>();
        SIBase meter = new SIBase("meter", "m");

        system.addBase("meter", meter);

        assertTrue(system.baseNames().contains("meter"));
    }

    @Test
    void testContainsBaseFalseWhenMissing() {
        UnitSystem<SIBase> system = new UnitSystem<>();

        assertFalse(system.containsBase("foo"));
        assertTrue(system.lookupBase("foo").isEmpty());
    }
}
