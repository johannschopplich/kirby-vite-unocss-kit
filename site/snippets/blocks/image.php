<?php

use Kirby\Toolkit\Html;

/** @var \Kirby\Cms\Block $block */
$alt     = $block->alt();
$caption = $block->caption();
$link    = $block->link();
$ratio   = $block->ratio();
$style   = $ratio->isEmpty() ? null : 'aspect-ratio: ' . $ratio . '; object-fit: ' . ($block->crop()->isTrue() ? 'cover' : 'contain');
$img     = null;

// The first block can hold the page's largest image, which shouldn't wait for layout.
$loadingAttrs = $block->isFirst() && $block->parent()->isActive() ? ['fetchpriority' => 'high'] : ['loading' => 'lazy'];

if ($block->location()->value() === 'web') {
  if ($block->src()->isEmpty()) return;
  $img = Html::img($block->src(), [...$loadingAttrs, 'alt' => $alt, 'style' => $style]);
} elseif ($image = $block->image()->toFile()) {
  if ($alt->isEmpty()) $alt = $image->alt();
  if ($caption->isEmpty()) $caption = $image->caption();

  $img = Html::img(
    $image->url(),
    [
      ...$loadingAttrs,
      'srcset' => $image->srcset(),
      // `auto` lets lazy images pick their rendered width. The fallback follows
      // the layout's and `.box`'s padding and caps at the `.prose` width.
      'sizes' => 'auto, min(42rem, 100vw - 4rem)',
      'width' => $image->width(),
      'height' => $image->height(),
      'style' => $style,
      'alt' => $alt
    ]
  );
} else {
  return;
}

?>
<figure>
  <?php if ($link->isNotEmpty()) : ?>
    <a href="<?= $link->toUrl() ?>">
      <?= $img ?>
    </a>
  <?php else : ?>
    <?= $img ?>
  <?php endif ?>

  <?php if ($caption->isNotEmpty()) : ?>
    <figcaption>
      <?= $caption->permalinksToUrls() ?>
    </figcaption>
  <?php endif ?>
</figure>
