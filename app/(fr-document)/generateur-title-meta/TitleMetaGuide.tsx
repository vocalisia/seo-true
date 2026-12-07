import Image from "next/image";
import Link from "next/link";

const googleTitleLinkUrl = "https://developers.google.com/search/docs/appearance/title-link";
const googleSnippetUrl = "https://developers.google.com/search/docs/appearance/snippet";
const googleHelpfulContentUrl =
  "https://developers.google.com/search/docs/fundamentals/creating-helpful-content";

export default function TitleMetaGuide() {
  return (
    <section className="mt-16 border-t border-white/10 pt-12" aria-labelledby="title-meta-guide">
      <div className="max-w-4xl">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-cyan-100">
          Guide pratique
        </p>
        <h2 id="title-meta-guide" className="mt-3 text-2xl font-semibold text-white sm:text-3xl">
          Écrire un title, une meta et une URL qui expliquent vraiment votre page
        </h2>
        <p className="mt-5 text-base leading-8 text-slate-300">
          Un bon snippet ne commence pas par une astuce de longueur. Il commence par une page qui sait
          répondre à une demande précise. Le title, la meta description et l&apos;URL servent ensuite à
          rendre cette réponse lisible avant le clic. Ce générateur propose un point de départ : il vous
          aide à mettre le sujet, le lecteur et l&apos;angle utile dans le même brouillon. Il ne garantit ni
          une position ni le texte exact que Google affichera. Google compose automatiquement les title
          links à partir de plusieurs signaux de la page et du Web, dont le titre HTML, le titre visible,
          les H1 et parfois le contenu ou les liens. La bonne méthode consiste donc à rendre ces éléments
          cohérents, puis à vérifier les données réelles après mise en ligne.
        </p>
        <p className="mt-4 text-base leading-8 text-slate-300">
          L&apos;objectif n&apos;est pas de remplir trois champs à tout prix. Votre lecteur doit pouvoir répondre
          très vite à trois questions : « cette page traite-t-elle bien de mon problème ? », « est-ce que
          je vais y trouver la forme de réponse que j&apos;attends ? » et « pourquoi devrais-je cliquer sur
          ce résultat plutôt qu&apos;un autre ? ». Quand le title promet une méthode, le H1 annonce une
          comparaison et l&apos;introduction vend un audit, la page envoie trois messages différents. Cette
          incohérence rend la décision plus difficile et augmente le risque que le moteur reformule le
          titre. À l&apos;inverse, une promesse unique, tenue par le contenu, donne au lecteur une raison
          claire d&apos;ouvrir la page.
        </p>
      </div>

      <figure className="mt-8 max-w-4xl overflow-hidden rounded-lg border border-white/10 bg-slate-900">
        <Image
          src="/images/seo-true-title-meta-tool.png"
          alt="Une même intention décrite par un title, une meta description et une URL courte"
          width={1200}
          height={630}
          className="h-auto w-full"
        />
        <figcaption className="px-4 py-3 text-sm leading-6 text-slate-300">
          Le title annonce le sujet, la meta précise l&apos;utilité et l&apos;URL reste lisible.
        </figcaption>
      </figure>

      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        <article className="rounded-lg border border-white/10 bg-white/[0.035] p-5">
          <h3 className="text-lg font-semibold text-white">Ce que produit l&apos;outil</h3>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            Il génère plusieurs formulations de title, une meta description et une URL courte à partir
            de votre requête principale. Les propositions sont copiables, mais elles restent des
            hypothèses éditoriales. Choisissez celle qui décrit le plus fidèlement la page déjà prévue,
            puis ajustez les mots qui seraient trop vagues, trop ambitieux ou absents du contenu réel.
          </p>
        </article>
        <article className="rounded-lg border border-white/10 bg-white/[0.035] p-5">
          <h3 className="text-lg font-semibold text-white">Ce que l&apos;outil ne peut pas décider</h3>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            Il ne connaît ni votre historique Search Console complet, ni les contraintes légales de
            votre secteur, ni la promesse qui différencie réellement votre offre. Il ne doit pas non
            plus servir à créer plusieurs pages quasi identiques. Une page existante qui répond déjà à
            la même intention mérite souvent une amélioration, pas un nouveau slug.
          </p>
        </article>
      </div>

      <div className="mt-12 max-w-4xl space-y-10">
        <section>
          <h2 className="text-2xl font-semibold text-white">1. Commencer par la question, pas par le mot-clé isolé</h2>
          <p className="mt-4 text-base leading-8 text-slate-300">
            Une requête est rarement un simple groupe de mots. « Audit Search Console », par exemple,
            peut vouloir dire : comprendre une baisse de clics, trouver des pages non indexées, préparer
            une priorisation ou vérifier un changement déjà publié. Avant d&apos;écrire le title, formulez
            la question du lecteur avec un verbe : « quelles pages corriger en premier ? », « comment
            expliquer les impressions sans clic ? », « comment contrôler l&apos;indexation ? ». Vous obtenez
            alors une intention exploitable et un angle qui ne dépend pas d&apos;un empilement de variantes.
          </p>
          <p className="mt-4 text-base leading-8 text-slate-300">
            Gardez une seule intention principale par page. Une page service peut promettre une méthode
            et un accompagnement. Un guide peut expliquer un processus. Un comparatif peut aider à
            choisir. Une page locale peut répondre à un besoin géographique réel. La même expression ne
            doit pas devenir une excuse pour mélanger un guide, une liste de prix, un comparatif et une
            page de contact. Si le lecteur doit comprendre plusieurs promesses, c&apos;est qu&apos;il manque une
            décision éditoriale avant la rédaction.
          </p>
          <p className="mt-4 text-base leading-8 text-slate-300">
            Cette étape protège aussi contre les titles artificiels. Un title qui répète la requête sous
            trois formes n&apos;aide pas davantage. Préférez une formulation qui nomme le sujet, puis un seul
            bénéfice vérifiable : « Audit Search Console : prioriser les pages », « Refonte SEO : méthode
            de migration », « Comparatif CRM : choisir selon le pipeline ». Le détail doit être présent
            plus bas dans la page ; le résultat de recherche n&apos;a besoin que d&apos;une promesse claire.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white">2. Construire un title qui peut tenir sur la page</h2>
          <p className="mt-4 text-base leading-8 text-slate-300">
            Le title HTML reste un signal important de contexte, mais il n&apos;est pas un bouton qui force
            l&apos;affichage. Google explique que ses title links peuvent s&apos;appuyer sur le titre HTML, le
            titre principal visible, les H1, les éléments Open Graph et d&apos;autres textes proéminents. La
            conséquence est simple : le title doit ressembler à votre H1 et à l&apos;ouverture de l&apos;article,
            sans être une copie rigide. Une page qui parle d&apos;un générateur doit dire qu&apos;elle est un
            générateur ; une page qui compare doit annoncer une comparaison ; une page qui documente une
            méthode doit l&apos;assumer dès le départ.
          </p>
          <p className="mt-4 text-base leading-8 text-slate-300">
            Utilisez le mot ou l&apos;expression principale assez tôt lorsque cela reste naturel. Ajoutez
            ensuite un angle qui rend le clic rationnel : une méthode, un cas d&apos;usage, une limite, un
            secteur ou une décision à prendre. Évitez les mots qui ne peuvent pas être prouvés dans la
            page, comme « numéro un », « garanti », « immédiat » ou « révolutionnaire ». Si une promesse
            mérite le clic, elle mérite aussi une explication, une démonstration ou un exemple dans le
            contenu. C&apos;est la meilleure manière de limiter le décalage entre le résultat et la visite.
          </p>
          <p className="mt-4 text-base leading-8 text-slate-300">
            Regardez ensuite la lisibilité, pas seulement un compteur. Un title court peut être excellent
            s&apos;il conserve le sujet et le bénéfice. Un title plus long peut rester utile s&apos;il évite une
            ambiguïté importante. Le compteur de l&apos;outil sert à détecter une formule manifestement trop
            dense, pas à imposer une règle universelle. Relisez-le à voix haute : un humain qui cherche
            une réponse comprend-il la promesse sans devoir deviner le jargon ?
          </p>
          <p className="mt-4 text-sm leading-7 text-slate-400">
            Référence : <a className="text-cyan-100 underline decoration-cyan-200/40 underline-offset-4 hover:text-white" href={googleTitleLinkUrl} target="_blank" rel="noreferrer">documentation Google sur les title links</a>.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white">3. Utiliser la meta description comme une aide à la décision</h2>
          <p className="mt-4 text-base leading-8 text-slate-300">
            La meta description n&apos;est pas un résumé décoratif. Elle doit aider une personne à savoir
            si la page répond à sa situation avant d&apos;ouvrir le résultat. Commencez par le résultat
            attendu, ajoutez les éléments réellement présents, puis indiquez une condition ou un format.
            Par exemple : « Identifiez les pages avec des impressions sans clic, classez les causes et
            préparez un plan de correction dans Search Console. » La phrase dit ce que le lecteur pourra
            faire et évite de promettre une hausse automatique de trafic.
          </p>
          <p className="mt-4 text-base leading-8 text-slate-300">
            Une description est crédible lorsqu&apos;elle apporte un peu plus que le title. Si le title est
            « Générateur de balises title, meta et URL SEO », la description peut expliquer que l&apos;outil
            produit des variantes à vérifier, calcule les longueurs et aide à garder une intention unique.
            Elle ne doit pas répéter le titre mot pour mot. Elle ne doit pas non plus accumuler des mots
            proches comme « SEO, référencement, optimisation, Google, visibilité » sans expliquer une
            action réelle.
          </p>
          <p className="mt-4 text-base leading-8 text-slate-300">
            Google peut construire l&apos;extrait visible à partir du contenu de la page au lieu d&apos;utiliser
            votre meta description. C&apos;est une raison supplémentaire de soigner l&apos;introduction et les
            premiers paragraphes. Le meilleur contrôle de snippet est un contenu qui formule clairement
            la réponse, avec les termes du lecteur et un contexte fidèle. La meta description reste utile
            comme synthèse unique ; elle n&apos;est pas une garantie d&apos;affichage ni un substitut au contenu.
          </p>
          <p className="mt-4 text-sm leading-7 text-slate-400">
            Référence : <a className="text-cyan-100 underline decoration-cyan-200/40 underline-offset-4 hover:text-white" href={googleSnippetUrl} target="_blank" rel="noreferrer">guide Google sur les snippets et les meta descriptions</a>.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white">4. Choisir une URL propre et durable</h2>
          <p className="mt-4 text-base leading-8 text-slate-300">
            Une URL utile reste courte, lisible et suffisamment stable pour durer après la campagne ou
            l&apos;année en cours. Le générateur retire les accents techniques, les apostrophes et les signes
            de ponctuation pour créer un slug en minuscules avec des tirets. Le résultat ne doit pas être
            une phrase entière. Il doit aider une personne, un navigateur et votre équipe à comprendre le
            sujet sans perdre les mots importants. « audit-search-console » est plus robuste que
            « decouvrez-comment-faire-un-audit-search-console-complet-en-2026 ».
          </p>
          <p className="mt-4 text-base leading-8 text-slate-300">
            Évitez les dates lorsque le contenu n&apos;est pas réellement annuel. Évitez aussi les catégories
            techniques, les identifiants internes et les variantes inutiles comme « page », « article »
            ou « final ». Un slug est une adresse, pas un titre de publicité. S&apos;il faut changer
            l&apos;intention de fond, évaluez d&apos;abord si la page existante peut être réécrite. Créer une
            nouvelle URL pour chaque variation abîme le maillage et rend le suivi plus difficile. Quand
            une URL a déjà été explorée ou liée, gardez-la si elle répond toujours au besoin principal.
          </p>
          <p className="mt-4 text-base leading-8 text-slate-300">
            Enfin, vérifiez l&apos;URL dans son contexte : le fil d&apos;Ariane, le title, le H1 et les liens
            internes doivent raconter la même histoire. Une URL locale doit vraiment porter une réponse
            locale. Une URL de comparatif doit conduire à une comparaison. Une URL de générateur doit
            ouvrir un outil fonctionnel. Le slug est sobre, mais il participe à la confiance avant même
            la lecture de la page.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white">5. Aligner title, H1, introduction et contenu</h2>
          <p className="mt-4 text-base leading-8 text-slate-300">
            La cohérence ne signifie pas répéter une phrase quatre fois. Elle signifie conserver la même
            promesse, avec un rôle adapté à chaque élément. Le title attire l&apos;attention dans un résultat.
            Le H1 confirme immédiatement le sujet de la page. L&apos;introduction répond à la question ou
            pose les conditions. Les H2 structurent la méthode, les critères et les exceptions. Le contenu
            apporte enfin les preuves, les exemples et les limites qui justifient le clic. Si un lecteur
            arrive depuis le title, il ne doit jamais avoir l&apos;impression d&apos;avoir été envoyé vers un autre
            sujet.
          </p>
          <p className="mt-4 text-base leading-8 text-slate-300">
            Prenons une page de comparaison. Un title comme « Comparatif CRM : choisir selon votre
            pipeline » peut devenir un H1 légèrement plus explicite : « Comparer les CRM selon votre
            pipeline commercial ». L&apos;introduction annonce alors les critères visibles : étapes du
            pipeline, qualité des données, reporting, intégration et prise en main. Les sections suivantes
            doivent réellement appliquer ces critères. Ce n&apos;est pas la présence du mot CRM qui rend la
            page utile, mais la capacité du lecteur à décider quoi vérifier avant de choisir.
          </p>
          <p className="mt-4 text-base leading-8 text-slate-300">
            Avant publication, faites un contrôle en quatre lignes : « Quelle question la page répond-elle
            ? », « quelle action le lecteur peut-il faire ? », « quelle preuve ou méthode lui donne-t-on ?
            », « quelle limite est clairement annoncée ? ». Si vous ne pouvez pas répondre, reprenez la
            promesse plutôt que d&apos;ajouter des variantes de mots-clés. Une bonne page est compréhensible
            pour une personne qui la découvre sans contexte de campagne.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white">6. Quatre exemples de brief avant génération</h2>
          <div className="mt-5 overflow-x-auto rounded-lg border border-white/10">
            <table className="min-w-full text-left text-sm text-slate-300">
              <thead className="bg-white/[0.05] text-slate-100">
                <tr>
                  <th className="px-4 py-3 font-semibold">Type de page</th>
                  <th className="px-4 py-3 font-semibold">Question du lecteur</th>
                  <th className="px-4 py-3 font-semibold">Angle à mettre en avant</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                <tr><td className="px-4 py-3">Service</td><td className="px-4 py-3">Qui peut m&apos;aider à diagnostiquer ce problème ?</td><td className="px-4 py-3">Méthode, périmètre et prochaine étape.</td></tr>
                <tr><td className="px-4 py-3">Guide</td><td className="px-4 py-3">Comment faire sans oublier une étape importante ?</td><td className="px-4 py-3">Procédure, exemple et limites.</td></tr>
                <tr><td className="px-4 py-3">Comparatif</td><td className="px-4 py-3">Quelle option correspond à mon cas ?</td><td className="px-4 py-3">Critères, méthode de choix et compromis.</td></tr>
                <tr><td className="px-4 py-3">Local</td><td className="px-4 py-3">Quelle réponse existe dans cette zone ?</td><td className="px-4 py-3">Spécificité locale vérifiable et disponibilité réelle.</td></tr>
              </tbody>
            </table>
          </div>
          <p className="mt-5 text-base leading-8 text-slate-300">
            Ces briefs ne sont pas des modèles à copier. Ils servent à distinguer la promesse utile de la
            simple présence d&apos;un mot. Pour une page service, mentionnez ce qui sera réellement analysé.
            Pour un guide, annoncez la procédure ou le résultat reproductible. Pour un comparatif, dites
            quels critères guident le choix et refusez les classements sans méthode. Pour une page locale,
            ajoutez une information qui change réellement la réponse dans le lieu concerné. Ensuite
            seulement, utilisez le générateur pour trouver une formulation courte et lisible.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white">7. Vérifier les propositions avant de les publier</h2>
          <p className="mt-4 text-base leading-8 text-slate-300">
            Une proposition copiée telle quelle n&apos;est pas une validation. Ouvrez la page concernée et
            relisez le title, le H1, l&apos;introduction, les liens internes et la conclusion. Le title
            annonce-t-il un élément absent ? La meta description résume-t-elle une page précise ou un
            discours générique ? L&apos;URL est-elle déjà employée par une page proche ? Les termes utilisés
            sont-ils ceux que votre public emploie réellement ? Une réponse négative est un signal pour
            corriger la page, pas pour forcer le snippet.
          </p>
          <p className="mt-4 text-base leading-8 text-slate-300">
            Vérifiez aussi les contraintes simples mais souvent oubliées : une seule balise title par
            page, un H1 visible qui identifie le contenu principal, une canonical qui pointe vers l&apos;URL
            voulue, un statut indexable si la page doit apparaître dans la recherche, et des liens internes
            qui permettent de la découvrir. Ces contrôles ne remplacent pas la qualité éditoriale. Ils
            empêchent simplement qu&apos;une page utile devienne confuse ou difficile à explorer.
          </p>
          <p className="mt-4 text-base leading-8 text-slate-300">
            Si la page cible une requête réglementée, médicale, financière ou juridique, ajoutez une
            vérification supplémentaire : chaque affirmation importante doit être sourcée, datée et
            limitée à son champ. Un title ne doit jamais transformer une estimation en certitude. Dans
            tous les secteurs, préférez une promesse sobre que vous pouvez tenir durablement à une formule
            spectaculaire qui attirera le mauvais public.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white">8. Mesurer sans inventer de cause</h2>
          <p className="mt-4 text-base leading-8 text-slate-300">
            Après publication, ne concluez pas dès le lendemain qu&apos;un title est bon ou mauvais. Google
            doit recrawler et retraiter la page, et l&apos;affichage peut évoluer. Dans Search Console,
            isolez l&apos;URL, choisissez une période comparable et regardez les impressions, les clics, le
            taux de clic, la position moyenne et surtout les requêtes réellement associées. Une progression
            des impressions peut venir d&apos;un changement de demande. Une variation des clics peut venir du
            pays, de l&apos;appareil, d&apos;un résultat enrichi ou d&apos;une mise à jour concurrente. Ces données sont
            des signaux à interpréter, pas une preuve automatique de causalité.
          </p>
          <p className="mt-4 text-base leading-8 text-slate-300">
            Choisissez une hypothèse à la fois. Par exemple : « la page apparaît sur des requêtes proches,
            mais le title ne dit pas que l&apos;outil génère aussi une URL propre ». Modifiez alors uniquement
            la promesse concernée, notez la date et laissez un délai cohérent avant de comparer. Si vous
            changez en même temps le texte, les liens, les données structurées et la navigation, vous ne
            saurez pas ce qui a contribué au résultat. Une mesure honnête accepte qu&apos;un effet reste
            incertain.
          </p>
          <p className="mt-4 text-base leading-8 text-slate-300">
            Le <Link className="text-cyan-100 underline decoration-cyan-200/40 underline-offset-4 hover:text-white" href="/simulateur-ctr-seo">simulateur CTR SEO</Link> peut vous aider à formaliser un scénario, mais il ne remplace pas les
            observations de Search Console. Utilisez-le pour préparer une hypothèse, puis revenez aux
            données de la page pour vérifier si le comportement réel va dans le même sens.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white">9. Les erreurs qui rendent un snippet moins crédible</h2>
          <ul className="mt-5 space-y-3 text-base leading-8 text-slate-300">
            <li><span className="font-semibold text-white">Promettre un résultat non démontré.</span> « Augmentez vos clics » est moins fiable qu&apos;« identifiez les éléments à tester » si la page propose seulement une méthode.</li>
            <li><span className="font-semibold text-white">Réutiliser le même title.</span> Deux pages qui semblent identiques obligent le lecteur et le moteur à deviner la différence. Donnez à chaque URL sa question principale.</li>
            <li><span className="font-semibold text-white">Écrire pour un compteur seulement.</span> Retirer les mots utiles pour atteindre une longueur arbitraire peut dégrader le sens. Gardez le contexte qui permet une bonne décision.</li>
            <li><span className="font-semibold text-white">Oublier l&apos;introduction.</span> Si le début de page est vague, Google peut préférer un autre extrait que votre meta description. Répondez tôt et sans détour inutile.</li>
            <li><span className="font-semibold text-white">Multiplier les URLs proches.</span> Une variation de title ne justifie pas une nouvelle page. Améliorez la ressource qui porte déjà la bonne intention lorsque c&apos;est possible.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white">10. Une checklist de sortie simple</h2>
          <ol className="mt-5 space-y-3 text-base leading-8 text-slate-300">
            <li><span className="font-semibold text-white">1.</span> Écrire la question précise à laquelle la page répond.</li>
            <li><span className="font-semibold text-white">2.</span> Choisir un title clair qui place le sujet et un angle réel.</li>
            <li><span className="font-semibold text-white">3.</span> Rédiger une meta description qui annonce le contenu, pas un résultat garanti.</li>
            <li><span className="font-semibold text-white">4.</span> Générer ou vérifier un slug court, lisible et durable.</li>
            <li><span className="font-semibold text-white">5.</span> Aligner H1, introduction, sections et liens internes sur cette même promesse.</li>
            <li><span className="font-semibold text-white">6.</span> Vérifier les affirmations importantes, la canonical, l&apos;indexabilité et la version mobile.</li>
            <li><span className="font-semibold text-white">7.</span> Noter la date de publication et observer les données réelles avant de conclure.</li>
          </ol>
          <p className="mt-5 text-base leading-8 text-slate-300">
            Cette checklist est volontairement courte. Elle vous laisse du temps pour le travail qui
            compte : rendre la page plus utile, plus exacte et plus facile à parcourir. Google recommande
            de privilégier des contenus fiables et créés d&apos;abord pour les personnes. Une belle balise
            n&apos;est pas une compensation pour un contenu vide ; elle est la porte d&apos;entrée d&apos;une réponse
            que le lecteur doit pouvoir utiliser une fois arrivé sur la page.
          </p>
          <p className="mt-4 text-sm leading-7 text-slate-400">
            Référence : <a className="text-cyan-100 underline decoration-cyan-200/40 underline-offset-4 hover:text-white" href={googleHelpfulContentUrl} target="_blank" rel="noreferrer">principes Google pour un contenu utile, fiable et pensé pour les lecteurs</a>.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white">11. Améliorer une page existante avant de créer une variante</h2>
          <p className="mt-4 text-base leading-8 text-slate-300">
            Lorsqu&apos;une page reçoit déjà des impressions, la première question n&apos;est pas « quel nouveau
            mot-clé ajouter ? ». C&apos;est « quelle question la page semble-t-elle déjà couvrir, et où la
            réponse reste-t-elle incomplète ? ». Ouvrez les requêtes et les pages dans Search Console,
            puis classez-les en trois groupes : celles qui décrivent exactement le sujet, celles qui
            révèlent une sous-question utile et celles qui montrent une attente différente. Les premières
            servent à resserrer la promesse. Les deuxièmes peuvent devenir une section, un exemple ou une
            réponse dans la FAQ. Les dernières signalent qu&apos;il faut clarifier le périmètre plutôt que
            forcer des termes qui n&apos;appartiennent pas à la page.
          </p>
          <p className="mt-4 text-base leading-8 text-slate-300">
            Cette discipline évite la multiplication de pages presque identiques. Si votre guide explique
            déjà comment analyser des impressions sans clic, une nouvelle page « améliorer les clics SEO »
            n&apos;est justifiée que si elle apporte une méthode distincte, des étapes propres et des liens
            internes cohérents. Sinon, vous créez deux réponses concurrentes et rendez le choix plus
            difficile pour les lecteurs comme pour les moteurs. Un meilleur title, une introduction plus
            directe, un H2 manquant ou un exemple concret peuvent souvent suffire à rendre la ressource
            existante plus utile.
          </p>
          <p className="mt-4 text-base leading-8 text-slate-300">
            Avant toute redirection ou modification d&apos;URL, vérifiez aussi ce qui pointe déjà vers la page :
            liens internes, partages, documents, campagnes et éventuels liens externes. Une adresse stable
            qui répond encore à la bonne intention est un actif. Si l&apos;intention a changé, préparez une
            transition explicite, gardez une canonical cohérente et contrôlez que les liens internes ne
            renvoient pas vers une promesse périmée. L&apos;outil peut suggérer un slug ; la décision finale
            doit toujours tenir compte de l&apos;historique réel de l&apos;URL.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-white">12. Préparer un test éditorial qui reste interprétable</h2>
          <p className="mt-4 text-base leading-8 text-slate-300">
            Pour apprendre d&apos;une amélioration, formulez le changement avant de le publier. Par exemple :
            « la page utilise le mot title, mais ne dit pas qu&apos;elle aide aussi à créer une URL propre ;
            je vais rendre cette fonction visible dans le title, le H1 et le premier paragraphe ». Cette
            phrase fixe une hypothèse vérifiable. Notez ensuite la date, l&apos;URL, les éléments réellement
            modifiés et les requêtes à observer. Vous évitez ainsi de confondre une variation de demande
            saisonnière avec l&apos;effet d&apos;une formulation.
          </p>
          <p className="mt-4 text-base leading-8 text-slate-300">
            Le suivi doit rester proportionné. Une petite page avec peu d&apos;impressions a besoin de plus de
            recul qu&apos;une page déjà très visible. Regardez les requêtes précises, le pays, l&apos;appareil et
            le type de résultat avant d&apos;interpréter une hausse ou une baisse. Si le moteur modifie le
            title affiché, comparez-le au H1 et aux premiers paragraphes : c&apos;est souvent une information
            sur l&apos;intention qu&apos;il a détectée, pas une raison de surcorriger la page le jour même.
          </p>
          <p className="mt-4 text-base leading-8 text-slate-300">
            Enfin, gardez la frontière entre aide à la rédaction et validation. Le générateur peut accélérer
            la première version ; la validation vient de la page complète, de sa lisibilité, de ses preuves
            et des données observées après recrawl. Cette méthode crée des itérations plus calmes : une
            promesse claire, un contenu qui la tient, un changement documenté et une mesure honnête.
          </p>
        </section>
        <section className="rounded-lg border border-cyan-200/20 bg-cyan-200/10 p-5">
          <h2 className="text-xl font-semibold text-white">Questions fréquentes</h2>
          <h3 className="mt-5 text-base font-semibold text-white">Google affiche-t-il toujours le title saisi ?</h3>
          <p className="mt-2 text-sm leading-7 text-slate-300">
            Non. Google peut produire un title link à partir de plusieurs éléments visibles ou techniques.
            La meilleure pratique consiste à garder une promesse cohérente entre le title, le H1 et le
            contenu, puis à attendre le recrawl avant d&apos;évaluer le rendu.
          </p>
          <h3 className="mt-5 text-base font-semibold text-white">Faut-il modifier toutes les meta descriptions en même temps ?</h3>
          <p className="mt-2 text-sm leading-7 text-slate-300">
            Non. Commencez par les pages qui ont déjà une visibilité pertinente, un problème clair et un
            contenu qui peut réellement soutenir une nouvelle promesse. Gardez un historique des tests
            afin de pouvoir interpréter les données plus tard.
          </p>
          <h3 className="mt-5 text-base font-semibold text-white">Une URL doit-elle contenir tous les mots-clés ?</h3>
          <p className="mt-2 text-sm leading-7 text-slate-300">
            Non. Elle doit surtout rester descriptive et stable. Conservez les mots qui identifient le
            sujet, retirez le bruit et ne créez pas une nouvelle adresse seulement pour ajouter une
            variante de requête.
          </p>
        </section>
      </div>
    </section>
  );
}
