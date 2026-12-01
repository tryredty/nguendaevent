# Nguenda Event

Site Next.js pour Nguenda Event, avec galerie temps réel et espace propriétaire Supabase.

## Lancer le site

```bash
npm run dev
```

Le site est disponible sur `http://localhost:3000` et l’espace propriétaire sur `http://localhost:3000/admin/login`.

## Activer l’espace propriétaire et la galerie temps réel

Les variables publiques Supabase sont déjà prévues dans `.env.local`.

1. Dans **Authentication > Users**, créez le compte propriétaire avec l’adresse `admin@nguendaevent.be` et le mot de passe choisi pour cet espace (UUID actuel : `ba088ed5-87f3-442b-a18d-be9ff7f8c681`).
2. Dans Supabase, ouvrez **SQL Editor** et exécutez intégralement [`supabase/schema.sql`](./supabase/schema.sql). Ce script attribue le rôle admin au propriétaire.
3. Connectez-vous avec ce compte via `/admin/login`.

L’administrateur peut alors importer une photo ou une vidéo, remplacer le fichier, modifier le titre/catégorie, masquer ou supprimer. L’onglet Location permet d’ajouter et de modifier les produits du catalogue. Toute publication apparaît sans rechargement sur le site grâce à Supabase Realtime.

## Contrôles qualité

```bash
npm run typecheck
npm run build
```
