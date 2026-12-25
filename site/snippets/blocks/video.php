<?php

use Kirby\Toolkit\Html;
use Kirby\Toolkit\Str;

/** @var \Kirby\Cms\Block $block */
$caption = $block->caption();

if ($block->location()->value() === 'kirby' && $video = $block->video()->toFile()) {
  $url = $video->url();
  $attrs = [
    'autoplay' => $block->autoplay()->toBool(),
    'controls' => $block->controls()->toBool(),
    'loop' => $block->loop()->toBool(),
    'muted' => $block->muted()->toBool() || $block->autoplay()->toBool(),
    'playsinline' => $block->autoplay()->toBool(),
    'poster' => $block->poster()->toFile()?->url(),
    'preload' => $block->preload()->value()
  ];
} else {
  $url = $block->url()->value();
  $attrs = [
    'class' => 'w-full aspect-video',
    'title' => Str::unhtml($caption->or('Video')),
    'loading' => 'lazy'
  ];
}

$embed = $url ? Html::video($url, [], array_filter($attrs)) : null;
if (!$embed) return;

?>
<figure>
  <?= $embed ?>
  <?php if ($caption->isNotEmpty()): ?>
    <figcaption>
      <?= $caption->permalinksToUrls() ?>
    </figcaption>
  <?php endif ?>
</figure>
