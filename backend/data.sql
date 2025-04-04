BEGIN;

-- Suppression de la contrainte de clé étrangère si elle existe
ALTER TABLE IF EXISTS public.event
    DROP CONSTRAINT IF EXISTS event_provider_id_fkey;
ALTER TABLE IF EXISTS public.event_date
    DROP CONSTRAINT IF EXISTS event_date_event_id_fkey;
ALTER TABLE IF EXISTS public.registration
    DROP CONSTRAINT IF EXISTS registration_client_id_fkey;
ALTER TABLE IF EXISTS public.registration
    DROP CONSTRAINT IF EXISTS registration_event_date_id_fkey;
ALTER TABLE IF EXISTS public.user_account
    DROP CONSTRAINT IF EXISTS user_account_type_id_fkey;

-- Suppression des anciennes tables si elles existent
DROP TABLE IF EXISTS public.event;
DROP TABLE IF EXISTS public.event_date;
DROP TABLE IF EXISTS public.registration;
DROP TABLE IF EXISTS public.user_account;
DROP TABLE IF EXISTS public.user_type;
DROP TABLE IF EXISTS public.emplacement;
DROP TABLE IF EXISTS products CASCADE;
DROP TABLE IF EXISTS order_items;
DROP TABLE IF EXISTS orders;


-- Création de la table event
CREATE TABLE IF NOT EXISTS public.event
(
    id          serial                                              NOT NULL,
    title       character varying(255) COLLATE pg_catalog."default" NOT NULL,
    description text COLLATE pg_catalog."default"                   NOT NULL,
    provider_id integer                                             NOT NULL,
    CONSTRAINT event_pkey PRIMARY KEY (id)
);

-- Création de la table event_date
CREATE TABLE IF NOT EXISTS public.event_date
(
    id         serial  NOT NULL,
    event_id   integer NOT NULL,
    event_date date    NOT NULL,
    CONSTRAINT event_date_pkey PRIMARY KEY (id)
);

-- Création de la table registration
CREATE TABLE IF NOT EXISTS public.registration
(
    id                serial  NOT NULL,
    client_id         integer NOT NULL,
    event_date_id     integer NOT NULL,
    registration_date timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT registration_pkey PRIMARY KEY (id)
);

-- Création de la table user_account
CREATE TABLE IF NOT EXISTS public.user_account
(
    id       serial                                              NOT NULL,
    name     character varying(255) COLLATE pg_catalog."default" NOT NULL,
    login    character varying(100) COLLATE pg_catalog."default" NOT NULL,
    password character varying(255) COLLATE pg_catalog."default" NOT NULL,
    email    character varying(255) COLLATE pg_catalog."default" NOT NULL,
    session  uuid DEFAULT gen_random_uuid(),
    type_id  integer                                             NOT NULL,
    CONSTRAINT user_account_pkey PRIMARY KEY (id),
    CONSTRAINT user_account_email_key UNIQUE (email),
    CONSTRAINT user_account_login_key UNIQUE (login)
);

-- Création de la table user_type
CREATE TABLE IF NOT EXISTS public.user_type
(
    id        serial                                             NOT NULL,
    type_name character varying(50) COLLATE pg_catalog."default" NOT NULL,
    CONSTRAINT user_type_pkey PRIMARY KEY (id),
    CONSTRAINT user_type_type_name_key UNIQUE (type_name)
);

-- Création de la nouvelle table emplacement
CREATE TABLE IF NOT EXISTS public.emplacement
(
    id          serial  NOT NULL,
    id_activite integer NOT NULL,
    CONSTRAINT emplacement_pkey PRIMARY KEY (id),
    CONSTRAINT emplacement_event_id_fkey FOREIGN KEY (id_activite)
        REFERENCES public.event (id) MATCH SIMPLE
        ON UPDATE NO ACTION
        ON DELETE CASCADE
);

-- Ajout des contraintes de clé étrangère sur les autres tables
ALTER TABLE IF EXISTS public.event
    ADD CONSTRAINT event_provider_id_fkey FOREIGN KEY (provider_id)
        REFERENCES public.user_account (id) MATCH SIMPLE
        ON UPDATE NO ACTION
        ON DELETE CASCADE;

ALTER TABLE IF EXISTS public.event_date
    ADD CONSTRAINT event_date_event_id_fkey FOREIGN KEY (event_id)
        REFERENCES public.event (id) MATCH SIMPLE
        ON UPDATE NO ACTION
        ON DELETE CASCADE;

ALTER TABLE IF EXISTS public.registration
    ADD CONSTRAINT registration_client_id_fkey FOREIGN KEY (client_id)
        REFERENCES public.user_account (id) MATCH SIMPLE
        ON UPDATE NO ACTION
        ON DELETE CASCADE;

ALTER TABLE IF EXISTS public.registration
    ADD CONSTRAINT registration_event_date_id_fkey FOREIGN KEY (event_date_id)
        REFERENCES public.event_date (id) MATCH SIMPLE
        ON UPDATE NO ACTION
        ON DELETE CASCADE;

ALTER TABLE IF EXISTS public.user_account
    ADD CONSTRAINT user_account_type_id_fkey FOREIGN KEY (type_id)
        REFERENCES public.user_type (id) MATCH SIMPLE
        ON UPDATE NO ACTION
        ON DELETE CASCADE;

COMMIT;

-- Insertion des types d'utilisateur
INSERT INTO public.user_type (type_name)
VALUES ('client'),
       ('provider'),
       ('admin');

-- Insertion des utilisateurs
INSERT INTO public.user_account (name, login, password, email, type_id)
VALUES ('John Client', 'client_john', 'password123', 'john.client@example.com', 1),        -- Client
       ('Comité des Fêtes', 'provider_comite', 'securepassword', 'comite@example.com', 2), -- Prestataire
       ('Admin User', 'admin_user', 'adminpassword', 'admin@example.com', 3);
-- Admin

-- Insertion des événements proposés par le prestataire
INSERT INTO public.event (title, description, provider_id)
VALUES ('Défilé de tracteurs', 'Un défilé avec des tracteurs de collection.', 2),
       ('Course de tracteurs à pédales', 'Une course hilarante pour les amateurs de tracteurs à pédales.', 2);

-- Insertion des horaires pour les événements
INSERT INTO public.event_date (event_id, event_date)
VALUES
    -- Horaires pour "Défilé de tracteurs"
    (1, '2025-09-07'),
    -- Horaires pour "Course de tracteurs à pédales"
    (2, '2025-09-07'),
    (2, '2025-09-08');

-- Insertion des inscriptions du client
INSERT INTO public.registration (client_id, event_date_id)
VALUES (1, 1), -- Inscription au "Défilé de tracteurs" (horaire unique)
       (1, 2);
-- Inscription à un horaire de la "Course de tracteurs à pédales"

-- Insertion des emplacements pour les événements
INSERT INTO public.emplacement (id_activite)
VALUES (1), -- Emplacement pour le "Défilé de tracteurs"
       (2); -- Emplacement pour la "Course de tracteurs à pédales"



--table produit

CREATE TABLE products (
                          id SERIAL PRIMARY KEY,
                          name VARCHAR(150) NOT NULL,
                          description TEXT,
                          price DECIMAL(10,2) NOT NULL CHECK (price > 0),
                          stock INT DEFAULT 0 CHECK (stock >= 0),
                          type INT CHECK (type IN (1, 2, 3, 4)), -- Ex: 1 = goodies, 2 = repas etc.
                          provider_id INT REFERENCES user_account(id) ON DELETE CASCADE, -- Lien vers le prestataire
                          image_path VARCHAR(255),
                          created_at TIMESTAMP DEFAULT NOW()
);

INSERT INTO products (name, description, price, stock, type, provider_id,image_path,created_at) VALUES
    ('Mug Tractoriste du dimanche', 'Ce mug robuste arbore un dessin humoristique d’un tracteur dans un champ. Idéal pour commencer la journée avec un bon café avant de grimper sur le tracteur !', 12, 50, 1, 2,'https://res.cloudinary.com/dh1jymwrh/image/upload/v1741350152/mug_tractoriste_d1x03r.jpg',NOW()),
    ('Casquette Champion des Labours', 'Une casquette réglable brodée avec un petit tracteur et le texte Champion des Labours. Parfaite pour protéger du soleil en plein champ ou pour se la jouer stylé à la fête.', 17, 10, 1, 2,'https://res.cloudinary.com/dh1jymwrh/image/upload/v1741350152/casquette_drnyby.jpg',NOW()),
    ('Miniature de tracteur en métal', ' Une réplique miniature 1/32 du JOHN DEERE 6250R W7836 WIKING. Un incontournable pour les collectionneurs ou les amateurs de belles mécaniques agricoles.',65, 10, 1, 2,'https://res.cloudinary.com/dh1jymwrh/image/upload/v1741350152/tracteur_miniature_t2cpqc.jpg',NOW()),
    ('Porte clé de tracteur','Un porte clé de tracteur Claas Xerion 5000 Trac TS UH5859 en métal.',8.9,20,1,2,'https://res.cloudinary.com/dh1jymwrh/image/upload/v1742561241/products/eqeixfka9vstxlrptzcb.jpg',NOW()),
    ('Sac en toile écologique', 'Sac réutilisable en coton bio, parfait pour les courses.', 9.99, 120, 1, 1, 'https://res.cloudinary.com/dh1jymwrh/image/upload/v1742563380/sac_tracteur_yp6lrg.jpg',NOW());

CREATE TABLE orders (
                        id SERIAL PRIMARY KEY,
                        user_id INT REFERENCES user_account(id) ON DELETE CASCADE,
                        total_amount DECIMAL(10,2) NOT NULL CHECK (total_amount >= 0),
                        order_date TIMESTAMP DEFAULT NOW()
);

CREATE TABLE order_items (
                             id SERIAL PRIMARY KEY,
                             order_id INT REFERENCES orders(id) ON DELETE CASCADE,
                             product_id INT REFERENCES products(id) ON DELETE CASCADE,
                             quantity INT CHECK (quantity > 0),
                             price DECIMAL(10,2) NOT NULL CHECK (price >= 0),
                             subtotal DECIMAL(10,2) GENERATED ALWAYS AS (quantity * price) STORED
);

-- Création des catégories (avec un champ label)
CREATE TABLE IF NOT EXISTS faq_category (
                                            id SERIAL PRIMARY KEY,
                                            label VARCHAR(255) NOT NULL
    );

-- Création de la table FAQ (sans translations pour le moment)
CREATE TABLE IF NOT EXISTS faq (
                                   id SERIAL PRIMARY KEY,
                                   category_id INTEGER NOT NULL REFERENCES faq_category(id),
    question TEXT NOT NULL,
    answer TEXT NOT NULL
    );

-- Nettoyage préalable
DELETE FROM faq;
DELETE FROM faq_category;

-- Insertion des catégories avec labels
INSERT INTO faq_category (id, label) VALUES
                                         (1, 'Lieux et date'),
                                         (2, 'Activités'),
                                         (3, 'Stands');

-- Insertion des FAQs
INSERT INTO faq (category_id, question, answer)
VALUES
    (1, 'Où se passe la fête du tracteur ?', 'La fête du tracteur se déroule à La Sommette.'),
    (1, 'Quand se déroule la fête du tracteur ?', 'La fête du tracteur se déroulera le dimanche 7 septembre 2025.'),
    (1, 'Comment se rendre à la fête du tracteur ?', 'Vous pouvez vous rendre à la fête du tracteur en voiture.'),
    (1, 'Y a-t-il un parking sur place ?', 'Un grand parking vous attend sur place.'),
    (2, 'Où voir les activités proposées ?', 'Consultez la section ''Activités'' pour découvrir toutes les activités à découvrir le jour J.'),
    (2, 'Comment s''inscrire au défilé ?', 'Un formulaire sera prochainement mis à disposition pour vous inscrire.'),
    (3, 'Quels types de stands seront présents ?', 'Vous trouverez des stands de produits locaux, des stands alimentaires, et des stands artisanaux.'),
    (3, 'Est-ce qu''il y aura des stands alimentaires ?', 'Oui, plusieurs stands alimentaires proposeront des plats et des boissons tout au long de la journée.'),
    (3, 'Peut-on acheter des produits locaux sur place ?', 'Oui, des producteurs locaux proposeront leurs produits dans des stands dédiés.'),
    (3, 'Y aura-t-il des stands pour les enfants ?', 'Oui, des stands avec des activités pour enfants seront disponibles.'),
    (3, 'Les stands acceptent-ils les paiements par carte bancaire ?', 'La plupart des stands acceptent les paiements par carte bancaire, mais il est conseillé d''apporter un peu d''espèces.');

-- Création de la table newsletter
CREATE TABLE IF NOT EXISTS public.newsletter (
                                                 id SERIAL PRIMARY KEY,
                                                 email VARCHAR(255) UNIQUE NOT NULL
    );

-- Insertion des données de test dans la table newsletter
INSERT INTO public.newsletter (email)
VALUES ('romainarnouxsecond@gmail.com');
