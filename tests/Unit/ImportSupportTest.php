<?php

namespace Tests\Unit;

use App\Imports\ImportSupport;
use PHPUnit\Framework\TestCase;

class ImportSupportTest extends TestCase
{
    public function test_parse_boolean_recognizes_indonesian_and_english_values(): void
    {
        $this->assertTrue(ImportSupport::parseBoolean('1'));
        $this->assertTrue(ImportSupport::parseBoolean('true'));
        $this->assertTrue(ImportSupport::parseBoolean('YA'));
        $this->assertTrue(ImportSupport::parseBoolean('aktif'));
        $this->assertTrue(ImportSupport::parseBoolean(true));

        $this->assertFalse(ImportSupport::parseBoolean('0'));
        $this->assertFalse(ImportSupport::parseBoolean('tidak'));
        $this->assertFalse(ImportSupport::parseBoolean(false));
        $this->assertTrue(ImportSupport::parseBoolean('', true));
        $this->assertFalse(ImportSupport::parseBoolean(null, false));
    }

    public function test_parse_date_handles_iso_strings_and_excel_serial_numbers(): void
    {
        $this->assertSame('2026-07-01', ImportSupport::parseDate('2026-07-01'));
        $this->assertSame('2026-07-01', ImportSupport::parseDate('01-07-2026'));
        // Excel serial date 46204 corresponds to 2026-07-01
        $this->assertSame('2026-07-01', ImportSupport::parseDate(46204));
        $this->assertNull(ImportSupport::parseDate('not-a-date'));
        $this->assertNull(ImportSupport::parseDate(''));
    }

    public function test_trim_and_is_empty_row(): void
    {
        $this->assertSame('Halo', ImportSupport::trim('  Halo  '));
        $this->assertNull(ImportSupport::trim('   '));
        $this->assertNull(ImportSupport::trim(null));

        $this->assertTrue(ImportSupport::isEmptyRow(['a' => '  ', 'b' => null], ['a', 'b']));
        $this->assertFalse(ImportSupport::isEmptyRow(['a' => 'x', 'b' => null], ['a', 'b']));
    }
}
