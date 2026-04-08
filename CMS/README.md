1. WordPress & Backend

    Server: Start Apache og MySQL via XAMPP.

    Database: Opret databasen cms-opgave og installer WordPress.

    CORS: Tilføj header("Access-Control-Allow-Origin: *"); øverst i wp-config.php.

    Plugin: Aktiver minimal-plugin for at bruge shortcoden [velkomst].

2. Headless React Frontend

    Installation: Naviger til mappen headless-react i terminalen.

    Kommandoer: 1. npm install (installer afhængigheder).
    2. npm run dev (start frontenden).

    Konfiguration: Tjek at WP_API_URL i App.jsx peger på din lokale WordPress-sti.

3. Umbraco (.NET)

    SDK Tjek: Bekræft .NET 8 installation via dotnet --version.

    Skabelon: Installer den specifikke v13-pakke (LTS) for at matche .NET 8:

        dotnet new install Umbraco.Templates::13.5.2

    Oprettelse: 1. dotnet new umbraco -n MinUmbracoSide
    2. cd MinUmbracoSide
    3. dotnet run

    Login: Gå til http://localhost:[PORT]/umbraco for at færdiggøre installationen.