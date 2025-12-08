# Biblioteka Online - Frontend

Aplikacja frontendowa do zarządzania biblioteką online, umożliwiająca przeglądanie katalogu książek, rezerwacje oraz administrację zasobami bibliotecznymi.

## Technologie

- **React 19** - biblioteka UI
- **Vite** - narzędzie do budowania aplikacji
- **React Router DOM 7** - routing
- **Axios** - komunikacja HTTP
- **Bootstrap 5** - stylowanie
- **JWT** - autoryzacja (jwt-decode)

## Instalacja

```bash
npm install
```

## Uruchomienie

```bash
npm run dev
```

Aplikacja dostępna pod adresem: `http://localhost:5173/react/`

## Struktura projektu

```
src/
├── components/          # Komponenty wielokrotnego użytku
│   ├── Layout.jsx      # Nawigacja i układ strony
│   ├── checkRoles.jsx  # Sprawdzanie uprawnień użytkownika
│   ├── DeleteBookButton.jsx
│   ├── ReserveBookButton.jsx
│   └── ...             # Inne komponenty funkcjonalne
├── pages/              # Strony aplikacji
│   ├── BooksIndex.jsx  # Lista książek
│   ├── BookShow.jsx    # Szczegóły książki
│   ├── LoginPage.jsx   # Logowanie
│   ├── UserPanel.jsx   # Panel użytkownika
│   ├── LoansIndex.jsx  # Wypożyczenia
│   └── ...             # Inne strony
├── App.jsx             # Routing aplikacji
└── main.jsx            # Punkt wejścia
```

## Główne funkcjonalności

### Dla wszystkich użytkowników
- Przeglądanie książek, autorów, wydawców i kategorii
- Wyszukiwanie książek
- Wyświetlanie szczegółów zasobów
- Rejestracja i logowanie

### Dla zalogowanych klientów
- Panel użytkownika
- Rezerwacja dostępnych książek
- Przeglądanie swoich wypożyczeń i rezerwacji
- Edycja profilu

### Dla bibliotekarzy
- Zarządzanie wypożyczeniami:
  - Oznaczanie książek jako wypożyczone
  - Przyjmowanie zwrotów
  - Przedłużanie wypożyczeń
  - Naliczanie kar

### Dla administratorów
- Pełny CRUD dla:
  - Książek
  - Autorów
  - Wydawców
  - Kategorii
- Import/eksport danych (JSON, XML)
- Usuwanie zasobów

## Role użytkowników

Aplikacja obsługuje trzy role:
- **client** - zwykły użytkownik (może rezerwować książki)
- **librarian** - bibliotekarz (zarządza wypożyczeniami)
- **admin** - administrator (pełne uprawnienia)

## Konfiguracja API

Backend dostępny pod adresem: `http://localhost:8080/api`

Główne endpointy:
- `/api/books` - książki
- `/api/authors` - autorzy
- `/api/publishers` - wydawcy
- `/api/categories` - kategorie
- `/api/loans` - wypożyczenia
- `/api/users` - użytkownicy

## Autoryzacja

Aplikacja używa JWT (JSON Web Token) przechowywanego w `localStorage`:
- Token generowany przy logowaniu
- Automatyczne sprawdzanie wygaśnięcia tokena
- Wymagany header: `Authorization: Bearer <token>`

## Polecenia

```bash
npm run dev      # Uruchomienie w trybie deweloperskim
npm run build    # Budowanie produkcyjne
npm run preview  # Podgląd buildu produkcyjnego
npm run lint     # Sprawdzanie kodu (ESLint)
```

## Uwagi

- Aplikacja korzysta z base path `/react/` (konfiguracja w `vite.config.js`)
- Bootstrap 5 ładowany z CDN
- Wymagany działający backend na porcie 8080
