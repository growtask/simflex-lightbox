<?php

namespace Simflex\Lightbox\Tests;

use PHPUnit\Framework\TestCase;
use Simflex\Lightbox\Lightbox;

class LightboxTest extends TestCase
{
    public function testDistFilesExist(): void
    {
        foreach ([Lightbox::paths(), Lightbox::sliderPaths()] as $paths) {
            foreach ($paths as $type => $path) {
                $this->assertFileExists($path, $type);
                $this->assertGreaterThan(0, filesize($path), $type);
            }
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
        $this->assertSame(['css', 'css', 'js', 'js'], $extensions);
    }

    public function testVersionMatchesChangelog(): void
    {
        $changelog = file_get_contents(dirname(__DIR__) . '/CHANGELOG.md');
        $this->assertStringContainsString('## ' . Lightbox::VERSION, $changelog);
        $this->assertStringContainsString("const VERSION = '" . Lightbox::VERSION . "'", file_get_contents(Lightbox::sliderPaths()['js']));
    }
}
