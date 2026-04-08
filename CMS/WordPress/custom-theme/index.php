<?php get_header(); ?>

<?php if (have_posts()) : ?>
  <?php while (have_posts()) : the_post(); ?>
    <article class="indlaeg">
      <h2><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
      <p class="meta">Udgivet <?php the_date(); ?> af <?php the_author(); ?></p>
      <?php the_excerpt(); ?>
    </article>
  <?php endwhile; ?>
<?php else : ?>
  <p>Ingen indlæg fundet.</p>
<?php endif; ?>

<?php get_footer(); ?>