-- Add SEO fields to blogs table
ALTER TABLE `blogs` ADD `focus_keyword` text;
ALTER TABLE `blogs` ADD `keywords` text;
ALTER TABLE `blogs` ADD `category` text;
ALTER TABLE `blogs` ADD `tags` text;
ALTER TABLE `blogs` ADD `meta_robots` text DEFAULT 'index, follow';
ALTER TABLE `blogs` ADD `canonical_url` text;
ALTER TABLE `blogs` ADD `og_image` text;
