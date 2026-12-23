<?php

namespace Simflex\Lightbox;

final class Lightbox
{
    public const VERSION = '2.0.0';

    private function __construct()
    {
    }

    public static function distPath(): string
    {
        return dirname(__DIR__) . '/dist';
    }

    public static function files(): array
    {
        return ['css' => 'lightbox.css', 'js' => 'lightbox.js'];
    }

    public static function sliderFiles(): array
    {
        return ['css' => 'slider.css', 'js' => 'slider.js'];
    }

    public static function paths(): array
    {
        $dist = self::distPath();

        return array_map(static fn(string $file): string => $dist . '/' . $file, self::files());
    }

    public static function sliderPaths(): array
    {
        $dist = self::distPath();

        return array_map(static fn(string $file): string => $dist . '/' . $file, self::sliderFiles());
    }
}
