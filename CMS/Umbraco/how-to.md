1. Få systemet op at køre
Gå ind i terminalen.

    Kør dotnet new install Umbraco.Templates::13.5.2.

    Opret med dotnet new umbraco -n MinSide.

    Gå ind i mappen og start det hele med dotnet run.

2. Log ind i backenden
Når terminalen skriver "Now listening on...", så kopierer du linket over i din browser. Husk at skrive /umbraco til sidst i adressen. Opret din bruger, og så lander du i kontrolpanelet.

3. Byg din struktur
I Umbraco skal man selv definere alt indhold fra bunden – der er ikke faste felter klar med det samme som i WordPress.

    Hop over i Settings og find Document Types.

    Lav f.eks. en "Forside". Her tilføjer du "Properties" det er felter som f.eks. "overskrift" eller "brødtekst".

4. Gør den Headless (Delivery API)
Hvis du vil have data ud til din React-app, præcis som du gjorde med WordPress, skal du aktivere API'en:

    Åbn filen appsettings.json i VS Code.

    Find sektionen med DeliveryApi og ret både Enabled og PublicAccess til true.

    Nu kan du hente dine data som ren JSON via stien /umbraco/delivery/api/v2/content. Det gør det super nemt at forbinde til din frontend.
