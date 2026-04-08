<?php get_header(); ?>

<?php if (have_posts()) : the_post(); ?>
  <article class="indlaeg">
    <h2><?php the_title(); ?></h2>
    <p class="meta">Udgivet <?php the_date(); ?> af <?php the_author(); ?></p>
    <?php the_content(); ?>
  </article>
<?php endif; ?>

<?php get_footer(); ?>