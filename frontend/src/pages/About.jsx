import heroImage from "../images/karadeniz.png";

export default function About() {
    return (
        <div className="about-page">

            <section
                className="about-hero"
                style={{ backgroundImage: `url(${heroImage})` }}
            >
                <div className="overlay">
                    <h1>Keşif Projesi</h1>
                    <p>Doğu Karadeniz’i keşfetmenin dijital yolu</p>
                </div>
            </section>

            <section className="about-content">
                <div className="block">
                    <h2>Hakkımızda</h2>
                    <p>
                        Keşif Projesi, Doğu Karadeniz’in sisle örtülü dağlarını, coşkuyla akan derelerini ve yüzyıllardır ayakta duran kültürel mirasını dijital dünyaya taşıyan bir keşif platformudur.
                        Bu proje; sadece “gidilecek yerleri” göstermekle kalmaz, orada hissedilecek duyguları da kullanıcıya sunmayı amaçlar.

                        Yeşilin her tonunu barındıran yaylalar, denizle dağların iç içe geçtiği eşsiz manzaralar ve her köşesinde ayrı bir hikâye saklayan bu coğrafya, Keşif Projesi ile yeniden keşfedilir.
                    </p>
                </div>

                <div className="block">
                    <h2>Vizyonumuz</h2>
                    <p>Doğu Karadeniz’i;
                        sadece bakılan değil,
                        yaşanan, hissedilen ve hatırlanan bir deneyime dönüştürmek.

                        Doğayı, kültürü ve yerel değerleri koruyarak; modern, sade ve erişilebilir bir dijital keşif deneyimi sunmak.
                        Her kullanıcının, bu coğrafyayla kendi bağını kurabilmesini sağlamak.
                    </p>
                </div>

                <div className="block">
                    <h2>Misyonumuz</h2>
                    <p>Kullanıcıları kalabalık rotaların ötesine taşıyarak;
                        saklı kalmış yaylalarla, az bilinen patikalarla ve yerel yaşamla buluşturmak.

                        Keşif Projesi;
                        planlı, güvenli ve ilham verici rotalarla,
                        seyahati bir yolculuktan çok bir anıya dönüştürmeyi hedefler.
                    </p>
                </div>
            </section>

        </div>
    );
}
