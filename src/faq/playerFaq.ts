export interface FaqEntry {
  answer: string;
  question: string;
}

export interface FaqTheme {
  entries: FaqEntry[];
  title: string;
}

// Questions of the players, grouped by theme. The answers follow the game rules held by the API.
export const PLAYER_FAQ: FaqTheme[] = [
  {
    entries: [
      {
        answer:
          "Tout le monde peut parcourir les chasses et consulter leurs classements. Pour commencer une chasse, il faut un compte : c'est lui qui garde ta progression, ton temps et ton score.",
        question: "Faut-il un compte pour jouer ?",
      },
      {
        answer: "Au moins 12 caractères, dont une majuscule et un caractère spécial. Les règles sont vérifiées pendant que tu tapes.",
        question: "Quelles sont les règles du mot de passe ?",
      },
      {
        answer:
          "Dans ton profil. Tu peux y changer ton nom, ton e-mail et ton mot de passe, et tu y vois toutes les chasses auxquelles tu as participé avec leur état : en cours, en pause ou terminée.",
        question: "Où retrouver mes chasses et modifier mes informations ?",
      },
    ],
    title: "Ton compte",
  },
  {
    entries: [
      {
        answer:
          "Les chasses publiées par leurs concepteurs et ouvertes en ce moment. Une chasse qui n'a pas encore commencé apparaît grisée, avec sa date d'ouverture.",
        question: "Quelles chasses puis-je rejoindre ?",
      },
      {
        answer:
          "Il faut avoir le temps de la terminer avant qu'elle ferme. Une chasse estimée à une heure ne peut donc plus être commencée trente minutes avant sa fermeture : elle n'est plus proposée.",
        question: "Pourquoi une chasse a-t-elle disparu de la liste avant sa date de fin ?",
      },
      {
        answer: "Une chasse protégée par un code d'accès. Les organisateurs te le donnent, et il t'est demandé avant de commencer.",
        question: "Qu'est-ce qu'une chasse privée ?",
      },
      {
        answer:
          "Non, chaque joueur a une seule participation par chasse. Une chasse en solo peut aussi être complète si le nombre maximal de joueurs est atteint.",
        question: "Puis-je refaire une chasse ?",
      },
    ],
    title: "Choisir une chasse",
  },
  {
    entries: [
      {
        answer:
          "Cela dépend de son type. Pour une énigme texte, tu tapes la réponse. Pour un QCM, tu choisis une proposition. Pour un QR code, tu le scannes avec l'appareil photo de ton téléphone. Pour une énigme GPS, tu envoies ta position : il faut être à moins de 30 mètres du lieu.",
        question: "Comment répondre à une énigme ?",
      },
      {
        answer: "Non. Pour une réponse texte, les majuscules, les accents et les espaces en trop ne sont pas pris en compte.",
        question: "Les majuscules et les accents comptent-ils ?",
      },
      {
        answer: "Non. Les énigmes se jouent dans l'ordre, et on passe à la suivante seulement après avoir trouvé la bonne réponse.",
        question: "Puis-je passer une énigme ?",
      },
      {
        answer:
          "Autorise l'accès à la localisation ou à l'appareil photo dans ton navigateur, rapproche-toi du lieu, puis réessaie. Une erreur sur un QR code ou un GPS n'ajoute aucun malus.",
        question: "Ma position ou mon QR code n'est pas accepté, que faire ?",
      },
    ],
    title: "Résoudre les énigmes",
  },
  {
    entries: [
      {
        answer: "Ton score est ton temps total passé sur les énigmes, auquel s'ajoutent tes malus. Plus il est petit, mieux tu es classé.",
        question: "Comment mon score est-il calculé ?",
      },
      {
        answer:
          "Sur une énigme texte ou un QCM, chaque mauvaise réponse ajoute un malus en secondes, fixé par le concepteur de l'énigme. Sur un QR code ou un GPS, elle ne coûte que le temps passé.",
        question: "Que coûte une mauvaise réponse ?",
      },
      {
        answer:
          "Non. Il s'arrête dès que tu trouves la bonne réponse et repart seulement quand tu cliques sur « Énigme suivante ». Tu peux donc souffler ou te déplacer entre deux énigmes.",
        question: "Le chronomètre tourne-t-il entre deux énigmes ?",
      },
      {
        answer: "Non. Le temps est mesuré par le serveur à partir de ses propres horloges, jamais envoyé par ton navigateur.",
        question: "Mon temps peut-il être faussé par mon téléphone ?",
      },
    ],
    title: "Temps, malus et score",
  },
  {
    entries: [
      {
        answer:
          "Oui, entre deux énigmes. Si tu quittes l'écran ou changes d'application à ce moment-là, ta chasse passe en pause toute seule. Aucun temps n'est compté pendant la pause, même si elle dure plusieurs jours.",
        question: "Puis-je faire une pause ?",
      },
      {
        answer: "Une énigme commencée doit être terminée : le chronomètre continue de tourner, et le temps écoulé est compté à ta prochaine réponse.",
        question: "Et si je quitte pendant une énigme ?",
      },
      {
        answer:
          "Reviens sur la chasse depuis la liste des chasses. Tu retrouves l'écran entre deux énigmes, et le chronomètre repart quand tu lances l'énigme suivante.",
        question: "Comment reprendre ma chasse ?",
      },
    ],
    title: "Pause et reprise",
  },
  {
    entries: [
      {
        answer: "Une chasse en équipe se lance depuis sa salle d'équipe. Tu y crées une équipe, ou tu en rejoins une avec le code qu'un ami t'a donné.",
        question: "Comment jouer une chasse en équipe ?",
      },
      {
        answer: "Chaque chasse fixe son nombre maximal de membres. Tu ne peux faire partie que d'une seule équipe par chasse.",
        question: "Combien de joueurs par équipe ?",
      },
      {
        answer:
          "Oui, tant que personne n'a commencé. Le fondateur peut renommer l'équipe, changer son code, retirer un membre ou passer son rôle à un autre. S'il part, un autre membre devient fondateur. Dès qu'un membre commence la chasse, l'équipe est verrouillée.",
        question: "Puis-je quitter ou modifier mon équipe ?",
      },
      {
        answer:
          "Chaque membre joue sa propre partie, avec son propre chronomètre, comme en solo. Le score de l'équipe est calculé à partir des membres qui ont terminé, ramené au nombre maximal de membres : une petite équipe n'est pas désavantagée.",
        question: "Comment se joue la chasse en équipe ?",
      },
    ],
    title: "Jouer en équipe",
  },
  {
    entries: [
      {
        answer:
          "Seuls les joueurs qui ont terminé la chasse, du plus petit score au plus grand. En cas d'égalité, celui qui a reçu le moins de malus passe devant.",
        question: "Qui apparaît dans le classement ?",
      },
      {
        answer: "Ta chasse est sans doute en cours ou en pause. Termine-la pour y entrer, et suis ta progression depuis ton profil en attendant.",
        question: "Je n'apparais pas dans le classement, pourquoi ?",
      },
    ],
    title: "Classement",
  },
];
