<?php

namespace Simflex\Lightbox\Tests;

use PHPUnit\Framework\TestCase;
use Simflex\Lightbox\Lightbox;

class LightboxTest extends TestCase
{
    public function testDistFilesExist(): void
    {
        foreach (Lightbox::paths() as $type => $path) {
            $this->assertFileExists($path, $type);
            $this->assertGreaterThan(0, filesize($path), $type);
        }
    }

    public function testDistContainsOnlyStatic(): void
    {
        $extensions = [];
        foreach (new \DirectoryIterator(Lightbox::distPath()) as $file) {
            if ($file->isFile()) {
                $extensions[] = $file->getExtension();
            }
        }
        sort($extensions);
        $this->assertSame(['css', 'js'], $extensions);
    }

    public function testVersionMatchesChangelog(): void
    {
        $changelog = file_get_contents(dirname(__DIR__) . '/CHANGELOG.md');
        $this->assertStringContainsString('## ' . Lightbox::VERSION, $changelog);
    }
}
