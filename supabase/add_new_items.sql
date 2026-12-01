insert into public.media (title, category, media_type, storage_path, public_url, alt_text, sort_order)
values
  ('Arche fuchsia & mur floral', 'Anniversaire', 'image', 'seed/realisation_arche_fuchsia.jpg', '/images/realisation_arche_fuchsia.jpg', 'Arche rose, ballons et cascade de fleurs fuchsia pour un anniversaire', 7),
  ('Baby shower bohème', 'Baby shower', 'image', 'seed/realisation_baby_shower_boheme.jpg', '/images/realisation_baby_shower_boheme.jpg', 'Arches nude, ballons terracotta et herbes de pampa pour une baby shower', 8),
  ('Bloom Bar en plein air', 'Bloom Bar', 'image', 'seed/realisation_bloom_bar.jpg', '/images/realisation_bloom_bar.jpg', 'Bloom Bar Nguenda Event avec fleurs fraîches en plein air', 9),
  ('Premier anniversaire sauge & caramel', 'Anniversaire', 'image', 'seed/realisation_anniversaire_1an_sauge.jpg', '/images/realisation_anniversaire_1an_sauge.jpg', 'Décor 1 an vert sauge avec chiffre géant en ballons et ourson', 10),
  ('Centre de table fleuri', 'Réception', 'image', 'seed/realisation_centre_table_floral.jpg', '/images/realisation_centre_table_floral.jpg', 'Vase martini garni de fleurs colorées sur table dressée', 11),
  ('Arche papillons pastel', 'Anniversaire', 'image', 'seed/realisation_arche_papillons.jpg', '/images/realisation_arche_papillons.jpg', 'Arche rose et lilas ornée de papillons et ballons pastel', 12),
  ('Baby shower fleurie', 'Baby shower', 'image', 'seed/realisation_baby_shower_floral.jpg', '/images/realisation_baby_shower_floral.jpg', 'Arches blanches, compositions florales bleues et présentoirs dorés', 13),
  ('Premier anniversaire pop', 'Anniversaire', 'image', 'seed/realisation_anniversaire_1an_rose.jpg', '/images/realisation_anniversaire_1an_rose.jpg', 'Décor 1 an rose et jaune avec chiffre géant en ballons', 14),
  ('EVJF tout en rose', 'EVJF', 'image', 'seed/realisation_evjf_rose.jpg', '/images/realisation_evjf_rose.jpg', 'Table dressée et arche de ballons roses pour un EVJF', 15),
  ('Arche fuchsia, vue d''ensemble', 'Anniversaire', 'image', 'seed/realisation_arche_fuchsia2.jpg', '/images/realisation_arche_fuchsia2.jpg', 'Arche rose et guéridon avec compositions florales fuchsia', 16)
on conflict (storage_path) do nothing;

-- 2. Nouveaux produits en location (catalogue)
insert into public.rental_products (title, description, category, storage_path, public_url, sort_order, is_featured)
values
  ('Chaises trône', 'Fauteuils blanc et or capitonnés, parfaits pour les mariés ou la reine de la fête.', 'Mobilier', 'seed/chaise_trone.jpg', '/images/chaise_trone.jpg', 7, false),
  ('Chafing dish argent', 'Réchaud de buffet rond en inox à couvercle vitré, pour garder vos plats au chaud avec élégance.', 'Art de la table', 'seed/chafing_dish_argent.jpg', '/images/chafing_dish_argent.jpg', 8, false),
  ('Chafing dish doré', 'La version or de notre réchaud de buffet, pour un service chic et raffiné.', 'Art de la table', 'seed/chafing_dish_or.jpg', '/images/chafing_dish_or.jpg', 9, false),
  ('Présentoirs cylindres', 'Socles blancs de différentes hauteurs pour sublimer gâteaux, fleurs et décors.', 'Décoration', 'seed/presentoirs_cylindres.jpg', '/images/presentoirs_cylindres.jpg', 10, false)
on conflict (storage_path) do nothing;
