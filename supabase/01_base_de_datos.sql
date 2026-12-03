-- =====================================================================
-- Aulas conectadas Sumapaz · Base de datos en Supabase
-- Cómo usarlo: Supabase → SQL Editor → New query → pegar TODO → Run.
-- Antes de ejecutar, cambia el correo de la última sección por el (o los)
-- correo(s) de las personas administradoras.
-- =====================================================================

-- 1) Administradores autorizados (solo se consulta desde la función es_admin)
create table if not exists public.admins (
  email text primary key
);

-- 2) Resultados de las evaluaciones
create table if not exists public.resultados (
  id                    text primary key check (char_length(id) between 8 and 64),
  creado                timestamptz not null default now(),
  fecha                 date not null,
  hora                  text check (char_length(hora) <= 8),
  id_cifrada            text not null check (char_length(id_cifrada) between 100 and 1000),  -- identificación cifrada (RSA-OAEP)
  id_ultimos4           text check (id_ultimos4 ~ '^[0-9]{1,4}$'),
  nombres               text not null check (char_length(nombres) between 3 and 120),
  cargo                 text not null check (char_length(cargo) <= 80),
  genero                text not null check (char_length(genero) <= 20),
  tipo_contrato         text not null check (char_length(tipo_contrato) <= 60),
  colegio               text not null check (char_length(colegio) <= 160),
  modulo                text not null check (modulo ~ '^M[1-9]$'),
  tema                  text check (char_length(tema) <= 120),
  capacitador           text check (char_length(capacitador) <= 80),
  intento               int  not null check (intento between 1 and 999),
  aciertos              int  not null check (aciertos between 0 and 20),
  total                 int  not null check (total between 1 and 20),
  porcentaje            int  not null check (porcentaje between 0 and 100),
  aprobado              boolean not null,
  duracion_min          int  check (duracion_min between 0 and 1440),
  respuestas            text check (char_length(respuestas) <= 200),
  dispositivo           text check (char_length(dispositivo) <= 20),
  autorizacion_fecha    timestamptz not null,
  autorizacion_version  text not null check (char_length(autorizacion_version) <= 40),
  app_version           text check (char_length(app_version) <= 20)
);
create index if not exists resultados_fecha_idx on public.resultados (fecha);

-- 3) Llave pública de cifrado (la leen los celulares para cifrar la identificación)
create table if not exists public.llave_publica (
  id      int primary key check (id = 1),
  spki    text not null,
  creado  timestamptz not null default now()
);

-- 4) Llave privada CIFRADA con la frase del administrador (nunca se guarda la frase)
create table if not exists public.llave_admin (
  id               int primary key check (id = 1),
  privada_cifrada  text not null,
  sal              text not null,
  iv               text not null,
  iteraciones      int  not null,
  creado           timestamptz not null default now()
);

-- 5) ¿El usuario que inició sesión es administrador?
create or replace function public.es_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where lower(email) = lower(coalesce(auth.jwt() ->> 'email', '')));
$$;

-- 6) Seguridad a nivel de filas (RLS)
alter table public.admins        enable row level security;
alter table public.resultados    enable row level security;
alter table public.llave_publica enable row level security;
alter table public.llave_admin   enable row level security;

drop policy if exists "celulares agregan resultados" on public.resultados;
create policy "celulares agregan resultados" on public.resultados for insert to anon, authenticated with check (true);
drop policy if exists "admin lee resultados" on public.resultados;
create policy "admin lee resultados" on public.resultados for select to authenticated using (public.es_admin());

drop policy if exists "todos leen llave publica" on public.llave_publica;
create policy "todos leen llave publica" on public.llave_publica for select to anon, authenticated using (true);
drop policy if exists "admin crea llave publica" on public.llave_publica;
create policy "admin crea llave publica" on public.llave_publica for insert to authenticated with check (public.es_admin());

drop policy if exists "admin lee llave privada" on public.llave_admin;
create policy "admin lee llave privada" on public.llave_admin for select to authenticated using (public.es_admin());
drop policy if exists "admin crea llave privada" on public.llave_admin;
create policy "admin crea llave privada" on public.llave_admin for insert to authenticated with check (public.es_admin());
-- (admins no tiene políticas: nadie la lee ni la modifica desde la app)

-- 7) Permisos explícitos de la API
revoke all on public.admins, public.resultados, public.llave_publica, public.llave_admin from anon, authenticated;
grant usage on schema public to anon, authenticated;
grant insert on public.resultados to anon, authenticated;
grant select on public.resultados to authenticated;
grant select on public.llave_publica to anon, authenticated;
grant insert on public.llave_publica to authenticated;
grant select, insert on public.llave_admin to authenticated;
revoke all on function public.es_admin() from public, anon;
grant execute on function public.es_admin() to authenticated;

-- 8) Correos de administradores  ← CAMBIA ESTE CORREO (agrega una línea por persona)
insert into public.admins (email) values
  ('correo.administrador@compensar.com')
on conflict do nothing;
