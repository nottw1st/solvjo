const products = [
  {
    "id": "baggy-t-shirt-grey",
    "title": "SØLV·JO Baggy T-Shirt grey",
    "price": 34.99,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "photos": [
      "assets/grey.jpg",
      "assets/grey-back.jpg"
    ],
    "description": " Oversized Boxy Fit mit Dropped Shoulders – hüftlang.  \n Material: 100 % Baumwolle, French Terry 260 g/m² \n Gerippter Kragen, Soft Washed Fabric, vorgeschrumpft \n SØLV·JO-Schriftzug klein auf der Brust und groß auf dem Rücken \n Pflege: 30 °C, nicht bleichen, nicht im Trockner trocknen \n "
  },
  {
    "id": "baggy-t-shirt-white",
    "title": "SØLV·JO Baggy T-Shirt white",
    "price": 34.99,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "photos": [
      "assets/white.jpg",
      "assets/white-back.jpg"
    ],
    "description": " Oversized Boxy Fit mit Dropped Shoulders – hüftlang.  \n Material: 100 % Baumwolle, French Terry 260 g/m² \n Gerippter Kragen, Soft Washed Fabric, vorgeschrumpft \n SØLV·JO-Schriftzug klein auf der Brust und groß auf dem Rücken \n Pflege: 30 °C, nicht bleichen, nicht im Trockner trocknen \n "
  },
  {
    "id": "baggy-t-shirt-pink",
    "title": "SØLV·JO Baggy T-Shirt pink",
    "price": 34.99,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "photos": [
      "assets/pink.jpg",
      "assets/pink-back.jpg"
    ],
    "description": " Oversized Boxy Fit mit Dropped Shoulders – hüftlang.  \n Material: 100 % Baumwolle, French Terry 260 g/m² \n Gerippter Kragen, Soft Washed Fabric, vorgeschrumpft \n SØLV·JO-Schriftzug klein auf der Brust und groß auf dem Rücken \n Pflege: 30 °C, nicht bleichen, nicht im Trockner trocknen \n "
  },
  {
    "id": "baggy-t-shirt-schwarz",
    "title": "SØLV·JO Baggy T-Shirt schwarz",
    "price": 34.99,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "photos": [
      "assets/black.jpg",
      "assets/black-back.jpg"
    ],
    "description": " Oversized Boxy Fit mit Dropped Shoulders – hüftlang.  \n Material: 100 % Baumwolle, French Terry 260 g/m² \n Gerippter Kragen, Soft Washed Fabric, vorgeschrumpft \n SØLV·JO-Schriftzug klein auf der Brust und groß auf dem Rücken \n Pflege: 30 °C, nicht bleichen, nicht im Trockner trocknen \n "
  },
  {
    "id": "boyfriend-shorts-white",
    "title": "SØLV·JO Boyfriend Shorts white",
    "price": 39.99,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "photos": [
      "assets/boyfriend-shorts-white.jpg",
      "assets/boyfriend-shorts-white-back.jpg"
    ],
    "description": " Knielange Shorts mit Low Waist und Relaxed Fit.  \n \n Material: 100 % Baumwolle, French Terry 320 g/m², innen angeraut \n Elastischer Bund mit innenliegender Kordel, Seitentaschen \n SØLV·JO-Schriftzug vorne und auf der rechten Gesäßtasche \n Pflege: 30 °C, nicht bleichen, nicht im Trockner trocknen \n "
  },
  {
    "id": "boyfriend-shorts-black",
    "title": "SØLV·JO Boyfriend Shorts black",
    "price": 39.99,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "photos": [
      "assets/boyfriend-shorts-black.jpg",
      "assets/boyfriend-shorts-black-back.jpg"
    ],
    "description": " Knielange Shorts mit Low Waist und Relaxed Fit.  \n \n Material: 100 % Baumwolle, French Terry 320 g/m², innen angeraut \n Elastischer Bund mit innenliegender Kordel, Seitentaschen \n SØLV·JO-Schriftzug vorne und auf der rechten Gesäßtasche \n Pflege: 30 °C, nicht bleichen, nicht im Trockner trocknen \n "
  },
  {
    "id": "boyfriend-shorts-pink",
    "title": "SØLV·JO Boyfriend Shorts pink",
    "price": 39.99,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "photos": [
      "assets/boyfriend-shorts-pink.jpg",
      "assets/boyfriend-shorts-pink-back.jpg"
    ],
    "description": " Knielange Shorts mit Low Waist und Relaxed Fit.  \n \n Material: 100 % Baumwolle, French Terry 320 g/m², innen angeraut \n Elastischer Bund mit innenliegender Kordel, Seitentaschen \n SØLV·JO-Schriftzug vorne und auf der rechten Gesäßtasche \n Pflege: 30 °C, nicht bleichen, nicht im Trockner trocknen \n "
  },
  {
    "id": "boyfriend-shorts-grey",
    "title": "SØLV·JO Boyfriend Shorts grey",
    "price": 39.99,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "photos": [
      "assets/boyfriend-shorts-grey.jpg",
      "assets/boyfriend-shorts-grey-back.jpg"
    ],
    "description": " Knielange Shorts mit Low Waist und Relaxed Fit.  \n \n Material: 100 % Baumwolle, French Terry 320 g/m², innen angeraut \n Elastischer Bund mit innenliegender Kordel, Seitentaschen \n SØLV·JO-Schriftzug vorne und auf der rechten Gesäßtasche \n Pflege: 30 °C, nicht bleichen, nicht im Trockner trocknen \n "
  },
  {
    "id": "signature-hoodie-pink",
    "title": "SØLV·JO Signature Hoodie pink",
    "price": 59.99,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "photos": [
      "assets/signature-hoodie-pink.jpg",
      "assets/signature-hoodie-pink-back.jpg"
    ],
    "description": " Oversized Hoodie mit Dropped Shoulders und doppellagiger Kapuze.  \n Material: 80 % Baumwolle / 20 % Polyester, Heavy French Terry 420 g/m², innen angeraut \n Kängurutasche, gerippte Bündchen und Saum, Double Stitched \n SØLV·JO-Schriftzug auf Brust und Rücken \n Pflege: 30 °C, nicht bleichen, nicht im Trockner trocknen \n "
  },
  {
    "id": "signature-hoodie-grey",
    "title": "SØLV·JO Signature Hoodie grey",
    "price": 59.99,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "photos": [
      "assets/signature-hoodie-grey.jpg",
      "assets/signature-hoodie-grey-back.jpg"
    ],
    "description": " Oversized Hoodie mit Dropped Shoulders und doppellagiger Kapuze.  \n Material: 80 % Baumwolle / 20 % Polyester, Heavy French Terry 420 g/m², innen angeraut \n Kängurutasche, gerippte Bündchen und Saum, Double Stitched \n SØLV·JO-Schriftzug auf Brust und Rücken \n Pflege: 30 °C, nicht bleichen, nicht im Trockner trocknen \n "
  },
  {
    "id": "signature-hoodie-white",
    "title": "SØLV·JO Signature Hoodie white",
    "price": 59.99,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "photos": [
      "assets/signature-hoodie-white.jpg",
      "assets/signature-hoodie-white-back.jpg"
    ],
    "description": " Oversized Hoodie mit Dropped Shoulders und doppellagiger Kapuze.  \n Material: 80 % Baumwolle / 20 % Polyester, Heavy French Terry 420 g/m², innen angeraut \n Kängurutasche, gerippte Bündchen und Saum, Double Stitched \n SØLV·JO-Schriftzug auf Brust und Rücken \n Pflege: 30 °C, nicht bleichen, nicht im Trockner trocknen \n "
  },
  {
    "id": "signature-sweatpants-grey",
    "title": "SØLV·JO Signature Sweatpants grey",
    "price": 54.99,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "photos": [
      "assets/signature-sweatpants-grey.jpg",
      "assets/signature-sweatpants-grey-back.jpg"
    ],
    "description": " Sweatpants mit Wide Straight Leg, Low Waist und voller Länge. \n \n Material: 80 % Baumwolle / 20 % Polyester, Heavy French Terry 420 g/m², innen angeraut \n Elastischer Bund mit innenliegender Kordel, Seiten- und Gesäßtasche \n SØLV·JO-Schriftzug vorne und auf der rechten Gesäßtasche \n Pflege: 30 °C, nicht bleichen, nicht im Trockner trocknen \n "
  },
  {
    "id": "signature-sweatpants-pink",
    "title": "SØLV·JO Signature Sweatpants pink",
    "price": 54.99,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "photos": [
      "assets/signature-sweatpants-pink.jpg",
      "assets/signature-sweatpants-pink-back.jpg"
    ],
    "description": " Sweatpants mit Wide Straight Leg, Low Waist und voller Länge. \n \n Material: 80 % Baumwolle / 20 % Polyester, Heavy French Terry 420 g/m², innen angeraut \n Elastischer Bund mit innenliegender Kordel, Seiten- und Gesäßtasche \n SØLV·JO-Schriftzug vorne und auf der rechten Gesäßtasche \n Pflege: 30 °C, nicht bleichen, nicht im Trockner trocknen \n "
  },
  {
    "id": "signature-sweatpants-white",
    "title": "SØLV·JO Signature Sweatpants white",
    "price": 54.99,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "photos": [
      "assets/signature-sweatpants-white.jpg",
      "assets/signature-sweatpants-white-back.jpg"
    ],
    "description": " Sweatpants mit Wide Straight Leg, Low Waist und voller Länge. \n \n Material: 80 % Baumwolle / 20 % Polyester, Heavy French Terry 420 g/m², innen angeraut \n Elastischer Bund mit innenliegender Kordel, Seiten- und Gesäßtasche \n SØLV·JO-Schriftzug vorne und auf der rechten Gesäßtasche \n Pflege: 30 °C, nicht bleichen, nicht im Trockner trocknen \n "
  },
  {
    "id": "signature-sweatpants-black",
    "title": "SØLV·JO Signature Sweatpants black",
    "price": 54.99,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "photos": [
      "assets/signature-sweatpants-black.jpg",
      "assets/signature-sweatpants-black-back.jpg"
    ],
    "description": " Sweatpants mit Wide Straight Leg, Low Waist und voller Länge. \n \n Material: 80 % Baumwolle / 20 % Polyester, Heavy French Terry 420 g/m², innen angeraut \n Elastischer Bund mit innenliegender Kordel, Seiten- und Gesäßtasche \n SØLV·JO-Schriftzug vorne und auf der rechten Gesäßtasche \n Pflege: 30 °C, nicht bleichen, nicht im Trockner trocknen \n "
  },
  {
    "id": "signature-hoodie-black",
    "title": "SØLV·JO Signature Hoodie black",
    "price": 59.99,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "photos": [
      "assets/signature-hoodie-black.jpg",
      "assets/signature-hoodie-black-back.jpg"
    ],
    "description": " Oversized Hoodie mit Dropped Shoulders und doppellagiger Kapuze.  \n Material: 80 % Baumwolle / 20 % Polyester, Heavy French Terry 420 g/m², innen angeraut \n Kängurutasche, gerippte Bündchen und Saum, Double Stitched \n SØLV·JO-Schriftzug auf Brust und Rücken \n Pflege: 30 °C, nicht bleichen, nicht im Trockner trocknen \n "
  }
];
