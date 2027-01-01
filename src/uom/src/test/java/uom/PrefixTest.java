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

class PrefixTest {

    @Test
    void testPrefixEqualityAndHashCode() {
        Prefix p1 = new Prefix("k", BigDecimal.valueOf(1000));
        Prefix p2 = new Prefix("k", BigDecimal.valueOf(1000));
        Prefix p3 = new Prefix("M", BigDecimal.valueOf(1000000));

        assertEquals(p1, p2);
        assertEquals(p1.hashCode(), p2.hashCode());
        assertNotEquals(p1, p3);
    }

    @Test
    void testPrefixProperties() {
        Prefix kilo = new Prefix("k", BigDecimal.valueOf(1000));

        assertEquals("k", kilo.symbol());
        assertEquals(BigDecimal.valueOf(1000), kilo.prefixFactor());
    }

    @Test
    void testPrefixOneIsIdentityPrefix() {
        assertEquals("", Prefix.ONE.symbol());
        assertEquals(BigDecimal.ONE, Prefix.ONE.prefixFactor());
        assertEquals(Prefix.ONE, new Prefix("", BigDecimal.ONE));
    }

    @Test
    void testPrefixEqualityIgnoresFactor() {
        Prefix p1 = new Prefix("k", BigDecimal.valueOf(1000));
        Prefix p2 = new Prefix("k", BigDecimal.valueOf(1234));

        assertEquals(p1, p2);
        assertEquals(p1.hashCode(), p2.hashCode());
    }
}
