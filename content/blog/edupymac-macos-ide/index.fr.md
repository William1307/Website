---
title: "edupymac : EduPython sur Mac"
date: 2026-12-05
excerpt: "EduPython, l'IDE Python des lycées français, ne fonctionne que sous Windows et n'évolue plus. Je le réécris en application macOS native, avec des agents Claude Code qui travaillent en parallèle."
tags: ["Python", "macOS", "Claude Code"]
---

![edupymac : l'éditeur, la console Python et la barre d'outils d'EduPython](./screenshot.png)
*edupymac 0.2.0 sur macOS : l'éditeur, la console et la barre d'outils, disposés comme dans EduPython.*

**EduPython** est l'IDE Python utilisé dans les lycées français. C'est PyScripter, Python et des bibliothèques préinstallées réunis en un seul paquet : on l'ouvre et on code, sans rien configurer. C'est exactement pour ça que je l'aime. Le hic : il ne fonctionne que sous Windows. La version 3.14 (2024) a été annoncée comme la dernière, et la réponse officielle pour les utilisateurs de Mac était « utilisez Wine ».

J'écris donc **edupymac**, une réécriture native pour macOS. C'est un projet personnel, en cours : la version actuelle est la 0.2.0, et je travaille vers la 1.0.

### L'objectif : la même fenêtre

Je ne veux pas d'un éditeur « inspiré de ». Un élève sur Mac doit voir la même fenêtre que le reste de la classe : même disposition, même barre d'outils, mêmes icônes, mêmes menus en français. Seules deux choses suivent macOS : les menus sont dans la barre de menus du Mac, et le thème suit le mode clair ou sombre. L'application tourne en natif sur les puces Apple silicon.

### Ce qu'il y a dedans

* **Éditeur :** coloration syntaxique Python, complétion à la frappe (jedi), indications de signature, pliage du code, recherche et remplacement.
* **Exécuter et déboguer :** le code de l'élève s'exécute dans un **processus Python séparé** : un programme qui plante ou qui boucle n'entraîne pas l'IDE. Le débogueur pas à pas repose sur `bdb` : points d'arrêt, pile d'appels, variables et surveillances.
* **Console Python** avec historique et complétion.
* **Bibliothèques incluses :** `lycee`, numpy, matplotlib, scipy, sympy, pandas, Pillow, turtle, scikit-learn, OpenCV, pygame, folium, PyOpenGL, pyserial, MySQL Connector.
* **Menu Outils :** lanceurs pour DB Browser for SQLite et Jupyter.

La pile technique est Python 3.13, PyQt6 et QScintilla. L'application est empaquetée avec Briefcase dans un DMG **signé ad hoc**, non notarié par Apple : le premier lancement demande donc un « Ouvrir quand même » manuel dans les Réglages Système. Le README explique comment faire.

### Construit avec des agents Claude Code

Je suis le seul développeur. Pour aller plus vite, je travaille avec des agents Claude Code en parallèle : un agent **chef** assemble les modules et possède les fichiers communs, et des agents **ouvriers** construisent chacun un module dans son propre worktree git, une pull request par module. La CI doit passer avant que quoi que ce soit n'arrive sur `main`. L'interface de chaque module est écrite dans un fichier de contrats, pour que les pièces s'emboîtent au moment de l'assemblage.

### Téléchargement et licence

* Téléchargement : [dernière version](https://github.com/William1307/edupymac/releases/latest) (il faut un Mac à puce Apple silicon).
* Code source : [github.com/William1307/edupymac](https://github.com/William1307/edupymac), sous licence GPL-3.0-or-later.

edupymac n'est **pas affilié** à EduPython (Vincent Maille) ni à PyScripter. C'est une réécriture indépendante, pour ceux qui aiment l'original et le veulent sur Mac.
