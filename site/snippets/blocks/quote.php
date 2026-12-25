<?php /** @var \Kirby\Cms\Block $block */ ?>
<figure>
  <blockquote>
    <p><?= $block->text()->permalinksToUrls() ?></p>
  </blockquote>
  <?php if ($block->citation()->isNotEmpty()): ?>
    <figcaption>
      <?= $block->citation()->permalinksToUrls() ?>
    </figcaption>
  <?php endif ?>
</figure>
