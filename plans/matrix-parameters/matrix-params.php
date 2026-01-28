<?php
// matrix-params.php

function parseMatrixPath(string $path): array {
    $segments = array_filter(explode('/', $path));
    $result = [];

    foreach ($segments as $part) {
        $pieces = explode(';', $part);
        $segment = urldecode(array_shift($pieces));
        $params = [];

        foreach ($pieces as $p) {
            if (str_contains($p, '=')) {
                [$key, $value] = explode('=', $p, 2);
                $params[urldecode($key)] = urldecode($value);
            } else {
                $params[urldecode($p)] = true;
            }
        }

        $result[] = ['segment' => $segment, 'params' => $params];
    }

    return $result;
}

function getSegmentParams(array $parsed, string|int $target): array {
    if (is_int($target)) {
        return $parsed[$target]['params'] ?? [];
    }
    foreach ($parsed as $seg) {
        if ($seg['segment'] === $target) {
            return $seg['params'];
        }
    }
    return [];
}

function flattenMatrixParams(array $parsed): array {
    $result = [];
    foreach ($parsed as $seg) {
        $result = array_merge($result, $seg['params']);
    }
    return $result;
}

// Usage in a simple router or framework:
// $matrixPath = parseMatrixPath($_SERVER['REQUEST_URI']);
// $userParams = getSegmentParams($matrixPath, 'users');
// $allParams = flattenMatrixParams($matrixPath);