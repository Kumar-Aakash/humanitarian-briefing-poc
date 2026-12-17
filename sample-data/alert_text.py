"""Text of the fictional sample crisis alert, in English and French.

The French version is a full alternative version of the alert (as a member agency
could submit it), not an annotated translation. Figures are identical in both.
"""

NB = ' '  # no-break space (French typography; the PDF base fonts have no narrow variant)

TEXT = {
    'en': {
        'watermark': 'SAMPLE DOCUMENT',
        'footer': 'DEMO-ALERT-PHL-1215 · Fictional crisis alert created for demonstration purposes only',
        'page': 'Page',
        'kicker': 'CRISIS ALERT · MEMBER AGENCY SUBMISSION',
        'title': 'Philippines Severe Typhoon Emergency — Crisis Alert',
        'banner': 'ILLUSTRATIVE SAMPLE: This is a fictional humanitarian crisis scenario created exclusively for '
                  'demonstration purposes. The crisis, statistics and submitting agency are not real.',
        'meta': [
            ('Alert reference', 'DEMO-ALERT-PHL-1215'),
            ('Alert date', '15 December 2026'),
            ('Submitted by', 'Visayas Community Response Network (fictional member agency)'),
            ('Country', 'Philippines (PH)'),
            ('Crisis type', 'Tropical Cyclone'),
            ('Secondary hazards', 'Flooding and Landslides'),
            ('Crisis severity', 'High'),
            ('Affected regions', 'Eastern Visayas, Bicol and Central Luzon'),
            ('Estimated affected', '850,000 people'),
            ('Estimated displaced', '125,000 people'),
            ('Damaged houses', '32,500'),
            ('Active evacuation centres', '320'),
        ],
        's1': '1. Situation overview',
        's1_body': [
            'A severe tropical cyclone has impacted multiple regions of the Philippines, bringing destructive '
            'winds, intense rainfall, widespread flooding and landslides.',
            'Eastern Visayas, Bicol and Central Luzon have experienced significant damage to residential '
            'buildings, public infrastructure, agricultural land and essential services.',
        ],
        's2': '2. Scale of the crisis',
        's2_body': 'Preliminary illustrative assessments indicate that approximately 850,000 people have been '
                   'affected, with an estimated 125,000 displaced from their homes. Approximately 32,500 houses have '
                   'sustained damage, while 320 evacuation centres are providing temporary accommodation and '
                   'emergency assistance.',
        'table_caption': 'Table 1 · Regional impact (illustrative sample data)',
        'table_head': ['Region', 'Affected population', 'Displaced population', 'Damaged houses', 'Evacuation centres'],
        'table_rows': [
            ['Eastern Visayas', '420,000', '65,000', '16,000', '150'],
            ['Bicol', '280,000', '40,000', '10,500', '110'],
            ['Central Luzon', '150,000', '20,000', '6,000', '60'],
            ['Total', '850,000', '125,000', '32,500', '320'],
        ],
        's3': '3. Regional situation',
        'regions': [
            ('<b>Eastern Visayas.</b> Most severely affected region in the sample scenario.', [
                'Extensive residential and infrastructure damage.',
                'Coastal flooding and strong winds.',
                'Significant population displacement.',
                'Disrupted access to safe drinking water.',
                'Priority needs: emergency shelter, clean water, food and healthcare.',
            ]),
            ('<b>Bicol.</b>', [
                'Widespread flooding and landslides.',
                'Agricultural damage and livelihood disruption.',
                'Several communities remain difficult to access.',
                'Incomplete healthcare facility damage assessments.',
                'Priority needs: food, healthcare, shelter and sanitation.',
            ]),
            ('<b>Central Luzon.</b>', [
                'Flooding in low-lying communities.',
                'Damage to agricultural land and residential properties.',
                'Temporary displacement and disruption of essential services.',
                'Priority needs: food assistance, clean water and livelihood support.',
            ]),
        ],
        's4': '4. Humanitarian needs',
        's4_body': 'Affected communities face urgent humanitarian needs, including emergency shelter, food assistance, '
                   'safe drinking water, sanitation and essential healthcare services.',
        's5': '5. Humanitarian access',
        's5_body': 'Flooded roads, damaged bridges and disrupted communication networks are limiting humanitarian '
                   'access to several remote communities.',
        's6': '6. Information gaps',
        's6_body': 'Further assessments are required to establish the full extent of infrastructure damage, healthcare '
                   'disruption and humanitarian needs in inaccessible areas.',
        'closing': 'This document is fictional sample data prepared for a proof-of-concept demonstration. It does not '
                   'describe a real event and is not an official document of any organisation.',
        'pdf_title': 'Philippines Severe Typhoon Emergency — Crisis Alert (Sample)',
        'pdf_author': 'Visayas Community Response Network (fictional)',
        'pdf_subject': 'Fictional crisis alert for demonstration purposes',
    },
    'fr': {
        'watermark': "DOCUMENT D'EXEMPLE",
        'footer': 'DEMO-ALERT-PHL-1215 · Alerte de crise fictive créée uniquement à des fins de démonstration',
        'page': 'Page',
        'kicker': "ALERTE DE CRISE · SOUMISSION D'UNE ORGANISATION MEMBRE",
        'title': 'Urgence liée à un violent typhon aux Philippines — Alerte de crise',
        'banner': f"EXEMPLE FICTIF{NB}: ce scénario de crise humanitaire fictif a été créé exclusivement à des fins "
                  "de démonstration. La crise, les statistiques et l'organisation qui soumet l'alerte ne sont pas réelles.",
        'meta': [
            ("Référence de l'alerte", 'DEMO-ALERT-PHL-1215'),
            ("Date de l'alerte", '15 décembre 2026'),
            ('Soumise par', 'Visayas Community Response Network (organisation membre fictive)'),
            ('Pays', 'Philippines (PH)'),
            ('Type de crise', 'Cyclone tropical'),
            ('Aléas secondaires', 'Inondations et glissements de terrain'),
            ('Gravité de la crise', 'Élevée'),
            ('Régions touchées', 'Visayas orientales, Bicol et Luzon central'),
            ('Personnes touchées (estimation)', f'850{NB}000 personnes'),
            ('Personnes déplacées (estimation)', f'125{NB}000 personnes'),
            ('Maisons endommagées', f'32{NB}500'),
            ("Centres d'évacuation ouverts", '320'),
        ],
        's1': '1. Aperçu de la situation',
        's1_body': [
            'Un violent cyclone tropical a frappé plusieurs régions des Philippines, provoquant des vents '
            'destructeurs, des pluies intenses, des inondations généralisées et des glissements de terrain.',
            'Les Visayas orientales, le Bicol et le Luzon central ont subi d\'importants dommages aux bâtiments '
            'résidentiels, aux infrastructures publiques, aux terres agricoles et aux services essentiels.',
        ],
        's2': '2. Ampleur de la crise',
        's2_body': f'Selon des évaluations préliminaires à titre indicatif, environ 850{NB}000 personnes ont été '
                   f'touchées, dont quelque 125{NB}000 déplacées hors de leur domicile. Environ 32{NB}500 maisons ont '
                   "été endommagées, et 320 centres d'évacuation offrent un hébergement temporaire et une assistance "
                   "d'urgence.",
        'table_caption': 'Tableau 1 · Impact par région (données d\'exemple fictives)',
        'table_head': ['Région', 'Population touchée', 'Population déplacée', 'Maisons endommagées',
                       "Centres d'évacuation"],
        'table_rows': [
            ['Visayas orientales', f'420{NB}000', f'65{NB}000', f'16{NB}000', '150'],
            ['Bicol', f'280{NB}000', f'40{NB}000', f'10{NB}500', '110'],
            ['Luzon central', f'150{NB}000', f'20{NB}000', f'6{NB}000', '60'],
            ['Total', f'850{NB}000', f'125{NB}000', f'32{NB}500', '320'],
        ],
        's3': '3. Situation par région',
        'regions': [
            ('<b>Visayas orientales.</b> Région la plus durement touchée dans le scénario d\'exemple.', [
                'Importants dommages aux habitations et aux infrastructures.',
                'Inondations côtières et vents violents.',
                'Déplacements de population importants.',
                "Accès à l'eau potable perturbé.",
                f"Besoins prioritaires{NB}: abris d'urgence, eau potable, alimentation et soins de santé.",
            ]),
            ('<b>Bicol.</b>', [
                'Inondations et glissements de terrain généralisés.',
                "Dommages agricoles et perturbation des moyens d'existence.",
                "Plusieurs communautés restent difficiles d'accès.",
                'Évaluations incomplètes des dommages aux établissements de santé.',
                f'Besoins prioritaires{NB}: alimentation, soins de santé, abris et assainissement.',
            ]),
            ('<b>Luzon central.</b>', [
                'Inondations dans les zones basses.',
                'Dommages aux terres agricoles et aux habitations.',
                'Déplacements temporaires et perturbation des services essentiels.',
                f"Besoins prioritaires{NB}: assistance alimentaire, eau potable et soutien aux moyens d'existence.",
            ]),
        ],
        's4': '4. Besoins humanitaires',
        's4_body': "Les communautés touchées ont des besoins humanitaires urgents, notamment en abris d'urgence, en "
                   'assistance alimentaire, en eau potable, en assainissement et en soins de santé essentiels.',
        's5': '5. Accès humanitaire',
        's5_body': 'Des routes inondées, des ponts endommagés et des réseaux de communication perturbés limitent '
                   "l'accès humanitaire à plusieurs communautés isolées.",
        's6': "6. Lacunes d'information",
        's6_body': "Des évaluations complémentaires sont nécessaires pour établir l'étendue réelle des dommages aux "
                   'infrastructures, de la perturbation des services de santé et des besoins humanitaires dans les '
                   'zones inaccessibles.',
        'closing': "Ce document contient des données d'exemple fictives préparées pour une démonstration de faisabilité. "
                   "Il ne décrit pas un événement réel et n'est le document officiel d'aucune organisation.",
        'pdf_title': 'Urgence liée à un violent typhon aux Philippines — Alerte de crise (exemple)',
        'pdf_author': 'Visayas Community Response Network (fictive)',
        'pdf_subject': 'Alerte de crise fictive à des fins de démonstration',
    },
}
