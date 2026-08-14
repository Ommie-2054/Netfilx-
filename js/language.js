export function initializeLanguage() {

    const selectHeader =
        document.getElementById(
            "languageSelector"
        );

    const selectFooter =
        document.getElementById(
            "footerLanguageSelector"
        );

    const title =
        document.getElementById(
            "heroTitle"
        );

    const subtitle =
        document.getElementById(
            "heroSubtitle"
        );

    const description =
        document.getElementById(
            "heroDescription"
        );

    function changeLanguage(lang) {

        if (selectHeader) selectHeader.value = lang;

        if (selectFooter) selectFooter.value = lang;

        if (lang === "hi") {

            if (title) {
                title.innerHTML =
                    "अनलिमिटेड फ़िल्में,<br>" +
                    "शो और बहुत कुछ";
            }

            if (subtitle) {
                subtitle.textContent =
                    "₹149 से शुरू। कभी भी कैंसल करें।";
            }

            if (description) {
                description.textContent =
                    "देखने के लिए तैयार हैं? " +
                    "अपनी सदस्यता शुरू या फिर से शुरू करने के लिए " +
                    "अपना ईमेल डालें।";
            }

        } else {

            if (title) {
                title.innerHTML =
                    "Unlimited movies,<br>" +
                    "shows, and more";
            }

            if (subtitle) {
                subtitle.textContent =
                    "Starts at ₹149. Cancel at any time.";
            }

            if (description) {
                description.textContent =
                    "Ready to watch? Enter your email " +
                    "to create or restart your membership.";
            }

        }

    }

    if (selectHeader) {
        selectHeader.addEventListener(
            "change",
            (e) => changeLanguage(e.target.value)
        );
    }

    if (selectFooter) {
        selectFooter.addEventListener(
            "change",
            (e) => changeLanguage(e.target.value)
        );
    }

}