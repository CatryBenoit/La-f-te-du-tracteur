BEGIN;

-- Suppression de la contrainte de clé étrangère si elle existe
ALTER TABLE IF EXISTS public.event DROP CONSTRAINT IF EXISTS event_provider_id_fkey;
ALTER TABLE IF EXISTS public.event_date DROP CONSTRAINT IF EXISTS event_date_event_id_fkey;
ALTER TABLE IF EXISTS public.registration DROP CONSTRAINT IF EXISTS registration_client_id_fkey;
ALTER TABLE IF EXISTS public.registration DROP CONSTRAINT IF EXISTS registration_event_date_id_fkey;
ALTER TABLE IF EXISTS public.user_account DROP CONSTRAINT IF EXISTS user_account_type_id_fkey;

-- Suppression des anciennes tables si elles existent
DROP TABLE IF EXISTS public.event;
DROP TABLE IF EXISTS public.event_date;
DROP TABLE IF EXISTS public.registration;
DROP TABLE IF EXISTS public.user_account;
DROP TABLE IF EXISTS public.user_type;

-- Création de la table event
CREATE TABLE IF NOT EXISTS public.event
(
    id serial NOT NULL,
    title character varying(255) COLLATE pg_catalog."default" NOT NULL,
    description text COLLATE pg_catalog."default" NOT NULL,
    provider_id integer NOT NULL,
    CONSTRAINT event_pkey PRIMARY KEY (id)
    );

-- Création de la table event_date
CREATE TABLE IF NOT EXISTS public.event_date
(
    id serial NOT NULL,
    event_id integer NOT NULL,
    event_date date NOT NULL,
    CONSTRAINT event_date_pkey PRIMARY KEY (id)
    );

-- Création de la table registration
CREATE TABLE IF NOT EXISTS public.registration
(
    id serial NOT NULL,
    client_id integer NOT NULL,
    event_date_id integer NOT NULL,
    registration_date timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT registration_pkey PRIMARY KEY (id)
    );

-- Création de la table user_account
CREATE TABLE IF NOT EXISTS public.user_account
(
    id serial NOT NULL,
    name character varying(255) COLLATE pg_catalog."default" NOT NULL,
    login character varying(100) COLLATE pg_catalog."default" NOT NULL,
    password character varying(255) COLLATE pg_catalog."default" NOT NULL,
    email character varying(255) COLLATE pg_catalog."default" NOT NULL,
    session uuid DEFAULT gen_random_uuid(),
    type_id integer NOT NULL,
    CONSTRAINT user_account_pkey PRIMARY KEY (id),
    CONSTRAINT user_account_email_key UNIQUE (email),
    CONSTRAINT user_account_login_key UNIQUE (login)
    );

-- Création de la table user_type
CREATE TABLE IF NOT EXISTS public.user_type
(
    id serial NOT NULL,
    type_name character varying(50) COLLATE pg_catalog."default" NOT NULL,
    CONSTRAINT user_type_pkey PRIMARY KEY (id),
    CONSTRAINT user_type_type_name_key UNIQUE (type_name)
    );

-- Création de la nouvelle table emplacement
CREATE TABLE IF NOT EXISTS public.emplacement
(
    id serial NOT NULL,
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

END;

BEGIN;

-- Insertion des types d'utilisateur
INSERT INTO public.user_type (type_name) VALUES
                                             ('client'),
                                             ('provider'),
                                             ('admin');

-- Insertion des utilisateurs
INSERT INTO public.user_account (name, login, password, email, type_id) VALUES
                                                                            ('John Client', 'client_john', 'password123', 'john.client@example.com', 1), -- Client
                                                                            ('Comité des Fêtes', 'provider_comite', 'securepassword', 'comite@example.com', 2), -- Prestataire
                                                                            ('Admin User', 'admin_user', 'adminpassword', 'admin@example.com', 3); -- Admin

-- Insertion des événements proposés par le prestataire
INSERT INTO public.event (title, description, provider_id) VALUES
                                                               ('Défilé de tracteurs', 'Un défilé avec des tracteurs de collection.', 2),
                                                               ('Course de tracteurs à pédales', 'Une course hilarante pour les amateurs de tracteurs à pédales.', 2);

-- Insertion des horaires pour les événements
INSERT INTO public.event_date (event_id, event_date) VALUES
-- Horaires pour "Défilé de tracteurs"
(1, '2025-09-07 14:00:00'),

-- Horaires pour "Course de tracteurs à pédales"
(2, '2025-09-07 15:00:00'),
(2, '2025-09-07 16:30:00');

-- Insertion des inscriptions du client
INSERT INTO public.registration (client_id, event_date_id) VALUES
                                                               (1, 1), -- Inscription au "Défilé de tracteurs" (horaire unique)
                                                               (1, 2); -- Inscription à l'un des horaires de la "Course de tracteurs à pédales"

-- Insertion des emplacements pour les événements
INSERT INTO public.emplacement (id_activite) VALUES
                                                 (1), -- Emplacement pour le "Défilé de tracteurs"
                                                 (2); -- Emplacement pour la "Course de tracteurs à pédales"

COMMIT;

BEGIN;
INSERT INTO public.event (title, description, provider_id) VALUES
                                                               ('test1 de tracteurs', 'Un défilé avec des tracteurs de collection.', 2),
                                                               ('test2 de tracteurs à pédales', 'Une course hilarante pour les amateurs de tracteurs à pédales.', 2);

-- Insertion des emplacements pour les événements
INSERT INTO public.emplacement (id_activite) VALUES
                                                 (0), -- Emplacement pour le "Défilé de tracteurs"
                                                 (0); -- Emplacement pour la "Course de tracteurs à pédales"

COMMIT;

