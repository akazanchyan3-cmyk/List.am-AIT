import React, { useState } from 'react';

const topListings = [
  {
    id: 't1',
    price: '70,000 ֏',
    period: 'օրական',
    title: 'Երկու հարկանի քարե առանձնատուն 1-ին փողոցում Քռնիում, 120 քմ, 2 սեն...',
    status: 'Գույքը ստուգված չէ',
    statusType: 'red',
    meta: '2 սեն., 120 քմ',
    location: 'Քռնի',
    badge: 'Գործակալություն',
    extraBadge: 'PRO',
    image: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 't2',
    price: '12,000 ֏',
    period: 'օրական',
    title: '2 սենյականոց բնակարան նորակառույց շենքում Խորենացի փողոցում...',
    status: 'Գույքը ստուգված չէ',
    statusType: 'red',
    meta: '2 սեն., 62 քմ, 3/9 հարկ',
    location: 'Կենտրոն',
    badge: 'Գործակալություն',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 't3',
    price: '120,000 ֏',
    period: 'օրական',
    title: 'Երեք հարկանի առանձնատուն Սարյան փողոցում...',
    status: 'Գույքը ստուգված չէ',
    statusType: 'red',
    meta: '6 սեն., 350 քմ',
    location: 'Ջրվեժ',
    badge: 'Գործակալություն',
    image: 'https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 't4',
    price: '$450,000',
    period: '',
    title: '4 սենյականոց բնակարան նորակառույց շենքում Արգիշտի փողոցում...',
    status: 'Գույքը ստուգված չէ',
    statusType: 'red',
    meta: '4 սեն., 145 քմ, 14/16 հարկ',
    location: 'Կենտրոն',
    badge: 'Գործակալություն',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 't5',
    price: '25,000 ֏',
    period: 'օրական',
    title: '2 սենյականոց բնակարան Հյուսիսային պողոտայում Կենտրոնում, 70 քմ...',
    status: 'Գույքը ստուգված չէ',
    statusType: 'red',
    meta: '2 սեն., 70 քմ, 5/9 հարկ',
    location: 'Կենտրոն',
    badge: 'Գործակալություն',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 't6',
    price: '550,000 ֏',
    period: 'ամսական',
    title: '4 սենյականոց բնակարան նորակառույց շենքում Արգիշտի փողոցում...',
    status: 'Գույքը ստուգված չէ',
    statusType: 'red',
    meta: '4 սեն., 130 քմ, 13/16 հարկ',
    location: 'Կենտրոն',
    badge: 'Գործակալություն',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 't7',
    price: '30,000 ֏',
    period: 'օրական',
    title: 'Երկու հարկանի քոթեջ Աղվերանում, 40 քմ, 1000 քմ հող...',
    status: 'Գույքը ստուգված չէ',
    statusType: 'red',
    meta: '2 սեն., 40 քմ',
    location: 'Աղվերան',
    badge: 'Գործակալություն',
    image: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 't8',
    price: '25,000 ֏',
    period: 'օրական',
    title: '2 սենյականոց բնակարան նորակառույց շենքում Ծարավ Աղբյուրի...',
    status: 'Գույքը ստուգված չէ',
    statusType: 'red',
    meta: '2 սեն., 70 քմ, 6/14 հարկ',
    location: 'Ավան',
    badge: 'Գործակալություն',
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 't9',
    price: '$275,000',
    period: '',
    title: 'Երկու հարկանի թաունհաուս 2-րդ թաղամասում Դավթաշենում, 150...',
    status: 'Գույքը ստուգված չէ',
    statusType: 'red',
    meta: '4 սեն., 150 քմ',
    location: 'Դավթաշեն',
    badge: '',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 't10',
    price: '$600,000',
    period: '',
    title: 'Բազմաֆունկցիոնալ գույք Երվանդ Քոչարի փողոցում Կենտրոնում...',
    status: 'Գույքը ստուգված չէ',
    statusType: 'red',
    meta: '6 սեն., 280 քմ',
    location: 'Կենտրոն',
    badge: 'Բացառիկ',
    badgeStyle: 'yellow',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 't11',
    price: '700,000 ֏',
    period: 'ամսական',
    title: 'Առևտրի և սպասարկման Վարդանանց փողոցում...',
    status: 'Գույքը ստուգված չէ',
    statusType: 'red',
    meta: '70 քմ',
    location: 'Կենտրոն',
    badge: 'Շտապ',
    badgeStyle: 'pink',
    topTag: 'ԳՈՐԾԱԿԱԼՈՒԹՅՈՒՆ',
    image: 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 't12',
    price: '$2,000,000',
    period: '',
    title: 'Երեք հարկանի քարե տուն Արմենակ Արմենակյան փողոցում...',
    status: 'Գույքը ստուգված չէ',
    statusType: 'red',
    meta: '7 սեն., 650 քմ',
    location: 'Նորք Մարաշ',
    badge: '',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=500&q=80'
  }
];

const regularListings = [
  {
    id: 'r1',
    price: '$170,000',
    title: '2 սենյականոց բնակարան նորակառույց շենքում Ծարավ...',
    status: 'Գույքը ստուգված չէ',
    statusType: 'red',
    meta: '2 սեն., 60 քմ, 4/20 հարկ',
    location: 'Ավան',
    badge: 'Գործակալություն',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'r2',
    price: '$328,000',
    title: '4 սենյականոց բնակարան նորակառույց շենքում Կոմիտաս...',
    status: 'Գույքը ստուգված չէ',
    statusType: 'red',
    meta: '4 սեն., 149 քմ, 4/15 հարկ',
    location: 'Արաբկիր',
    badge: 'Գործակալություն',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'r3',
    price: '$328,000',
    title: '4 սենյականոց բնակարան նորակառույց շենքում Կոմիտաս...',
    status: 'Գույքը ստուգված չէ',
    statusType: 'red',
    meta: '4 սեն., 149 քմ, 4/15 հարկ',
    location: 'Արաբկիր',
    badge: 'Գործակալություն',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'r4',
    price: '$215,000',
    title: '3 սենյականոց բնակարան նորակառույց շենքում Ադոնցի փող...',
    status: 'Գույքը ստուգված չէ',
    statusType: 'red',
    meta: '3 սեն., 98 քմ, 4/18 հարկ',
    location: 'Արաբկիր',
    badge: 'Գործակալություն',
    image: 'https://images.unsplash.com/photo-1565538810643-b5bdb714032a?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'r5',
    price: '$87,000',
    title: '1 սենյականոց բնակարան Սարյան փողոցում Կենտրոնում...',
    status: 'Գույքը ստուգված չէ',
    statusType: 'red',
    meta: '1 սեն., 42 քմ, 3/9 հարկ',
    location: 'Կենտրոն',
    badge: 'Գործակալություն',
    image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'r6',
    price: '$102,000',
    title: '3 սենյականոց բնակարան Բագրատունյաց պողոտայում...',
    status: 'Գույքը ստուգված չէ',
    statusType: 'red',
    meta: '3 սեն., 84 քմ, 7/9 հարկ',
    location: 'Շենգավիթ',
    badge: 'Գործակալություն',
    image: 'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'r7',
    price: '$115,000',
    title: '3 սենյականոց բնակարան Սարյան փողոցում Կենտրոնում...',
    status: 'Գույքը ստուգված չէ',
    statusType: 'red',
    meta: '3 սեն., 82 քմ, 5/5 հարկ',
    location: 'Կենտրոն',
    badge: 'Գործակալություն',
    image: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'r8',
    price: '$110,000',
    title: '2 սենյականոց բնակարան նորակառույց շենքում Իսակովի...',
    status: 'Գույքը ստուգված չէ',
    statusType: 'red',
    meta: '2 սեն., 58 քմ, 9/16 հարկ',
    location: 'Մալաթիա Սեբաստիա',
    badge: 'Գործակալություն',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'r9',
    price: '$117,000',
    title: '2 սենյականոց բնակարան Խանջյան փողոցում Կենտրոնում...',
    status: 'Գույքը ստուգված չէ',
    statusType: 'red',
    meta: '2 սեն., 64 քմ, 1/5 հարկ',
    location: 'Կենտրոն',
    badge: 'Գործակալություն',
    image: 'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'r10',
    price: '$410,000',
    title: '4 սենյականոց բնակարան Տերյան փողոցում Կենտրոնում...',
    status: 'Գույքը ստուգված չէ',
    statusType: 'red',
    meta: '4 սեն., 140 քմ, 5/6 հարկ',
    location: 'Կենտրոն',
    badge: 'Գործակալություն',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'r11',
    price: '$118,000',
    title: '3 սենյականոց բնակարան Սեբաստիա փողոցում...',
    status: 'Գույքը ստուգված չէ',
    statusType: 'red',
    meta: '3 սեն., 78 քմ, 6/9 հարկ',
    location: 'Մալաթիա Սեբաստիա',
    badge: 'Գործակալություն',
    image: 'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'r12',
    price: '$105,000',
    title: '2 սենյականոց բնակարան նորակառույց շենքում Իսակովի...',
    status: 'Գույքը ստուգված չէ',
    statusType: 'red',
    meta: '2 սեն., 62 քմ, 5/16 հարկ',
    location: 'Մալաթիա Սեբաստիա',
    badge: 'Գործակալություն',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'r13',
    price: '$300,000',
    title: '3 սենյականոց բնակարան Մաշտոցի պողոտայում...',
    status: 'Գույքը ստուգված չէ',
    statusType: 'red',
    meta: '3 սեն., 95 քմ, 4/5 հարկ',
    location: 'Կենտրոն',
    badge: 'Գործակալություն',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'r14',
    price: '$630,000',
    title: '4 սենյականոց բնակարան Աբովյան փողոցում Կենտրոնում...',
    status: 'Գույքը ստուգված չէ',
    statusType: 'red',
    meta: '4 սեն., 180 քմ, 3/5 հարկ',
    location: 'Կենտրոն',
    badge: 'Գործակալություն',
    image: 'https://images.unsplash.com/photo-1515263487990-61b07816b324?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'r15',
    price: '$375,000',
    title: '3 սենյականոց բնակարան նորակառույց շենքում Կոմիտաս...',
    status: 'Անհատական պատվերով',
    statusType: 'amber',
    meta: '3 սեն., 135 քմ, 10/14 հարկ',
    location: 'Արաբկիր',
    badge: 'Գործակալություն',
    image: 'https://images.unsplash.com/photo-1565538810643-b5bdb714032a?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'r16',
    price: '$100,000',
    title: '3 սենյականոց բնակարան Կոմիտասի պողոտայում...',
    status: 'Գույքը ստուգված չէ',
    statusType: 'red',
    meta: '3 սեն., 75 քմ, 4/5 հարկ',
    location: 'Արաբկիր',
    badge: 'Գործակալություն',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'r17',
    price: '$135,000',
    title: '3 սենյականոց բնակարան Շերամի փողոցում...',
    status: 'Գույքը ստուգված չէ',
    statusType: 'red',
    meta: '3 սեն., 82 քմ, 11/14 հարկ',
    location: 'Մալաթիա Սեբաստիա',
    badge: 'Գործակալություն',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'r18',
    price: '$359,000',
    title: '4 սենյականոց բնակարան նորակառույց շենքում Տերյան...',
    status: 'Անհատական պատվերով',
    statusType: 'amber',
    meta: '4 սեն., 150 քմ, 6/11 հարկ',
    location: 'Կենտրոն',
    badge: 'Գործակալություն',
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'r19',
    price: '$325,000',
    title: '4 սենյականոց բնակարան նորակառույց շենքում...',
    status: 'Գույքը ստուգված չէ',
    statusType: 'red',
    meta: '4 սեն., 142 քմ, 8/16 հարկ',
    location: 'Կենտրոն',
    badge: 'Գործակալություն',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'r20',
    price: '$240,000',
    title: '3 սենյականոց բնակարան Բաղրամյան պողոտայում...',
    status: 'Գույքը ստուգված չէ',
    statusType: 'red',
    meta: '3 սեն., 95 քմ, 11/11 հարկ',
    location: 'Արաբկիր',
    badge: 'Գործակալություն',
    image: 'https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'r21',
    price: '$300,000',
    title: '3 սենյականոց բնակարան նորակառույց շենքում Երզնկ...',
    status: 'Գույքը ստուգված չէ',
    statusType: 'red',
    meta: '3 սեն., 130 քմ, 13/14 հարկ',
    location: 'Արաբկիր',
    badge: 'Գործակալություն',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'r22',
    price: '$277,700',
    title: '3 սենյականոց բնակարան նորակառույց շենքում Դավթաշեն...',
    status: 'Գույքը ստուգված չէ',
    statusType: 'red',
    meta: '3 սեն., 115 քմ, 15/18 հարկ',
    location: 'Դավթաշեն',
    badge: 'Գործակալություն',
    image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'r23',
    price: '$343,000',
    title: '3 սենյականոց բնակարան նորակառույց շենքում Կոմիտաս...',
    status: 'Գույքը ստուգված չէ',
    statusType: 'red',
    meta: '3 սեն., 145 քմ, 12/13 հարկ',
    location: 'Արաբկիր',
    badge: 'Գործակալություն',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'r24',
    price: '$118,500',
    title: '2 սենյականոց բնակարան Ռուբինյանց փողոցում Քանաքեռ...',
    status: 'Գույքը ստուգված չէ',
    statusType: 'red',
    meta: '2 սեն., 64 քմ, 9/9 հարկ',
    location: 'Քանաքեռ Զեյթուն',
    badge: 'Շտապ',
    badgeStyle: 'pink',
    secondaryBadge: 'Գործակալություն',
    image: 'https://images.unsplash.com/photo-1515263487990-61b07816b324?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'r25',
    price: '$370,000',
    title: '4 սենյականոց բնակարան Սարյան փողոցում...',
    status: 'Գույքը ստուգված չէ',
    statusType: 'red',
    meta: '4 սեն., 135 քմ, 8/9 հարկ',
    location: 'Կենտրոն',
    badge: 'Գործակալություն',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'r26',
    price: '$120,500',
    title: '2 սենյականոց բնակարան Անդրանիկի փողոցում...',
    status: 'Գույքը ստուգված չէ',
    statusType: 'red',
    meta: '2 սեն., 67 քմ, 12/14 հարկ',
    location: 'Մալաթիա Սեբաստիա',
    badge: 'Բացառիկ',
    badgeStyle: 'yellow',
    secondaryBadge: 'Գործակալություն',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'r27',
    price: '$103,500',
    title: '2 սենյականոց բնակարան նորակառույց շենքում Նազարբեկ...',
    status: 'Գույքը ստուգված չէ',
    statusType: 'red',
    meta: '2 սեն., 53 քմ, 3/16 հարկ',
    location: 'Աջափնյակ',
    badge: 'Շտապ',
    badgeStyle: 'pink',
    secondaryBadge: 'Գործակալություն',
    image: 'https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'r28',
    price: '$450,000',
    title: '4 սենյականոց բնակարան նորակառույց շենքում Արգիշտի...',
    status: 'Գույքը ստուգված չէ',
    statusType: 'red',
    meta: '4 սեն., 145 քմ, 14/16 հարկ',
    location: 'Կենտրոն',
    badge: 'Գործակալություն',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=500&q=80'
  }
];

const propertyTypes = [
  {
    id: 'house',
    label: 'Վաճառք',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 'rent',
    label: 'Երկարաժամկետ',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 'daily',
    label: 'Օրավարձով',
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 'new',
    label: 'Նորակառույց',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 'resort',
    label: 'Առանձնատուն',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=200&q=80'
  }
];

function ListingCard({ item, isLiked, onToggleLike }) {
  const badgeClasses =
    item.badgeStyle === 'yellow'
      ? 'bg-yellow-400 text-neutral-900 font-bold'
      : item.badgeStyle === 'pink'
      ? 'bg-pink-500 text-white font-bold'
      : 'bg-neutral-900/80 text-white font-semibold backdrop-blur-[2px]';

  return (
    <article className="bg-white rounded-[10px] overflow-hidden border border-[#eceef2] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_6px_16px_rgba(0,0,0,0.08)] flex flex-col cursor-pointer">
      <div className="relative w-full h-[175px] bg-gray-200">
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          className="w-full h-full object-cover"
        />
        {item.topTag && (
          <span className="absolute top-2 left-2 bg-amber-500 text-neutral-900 text-[10px] font-extrabold px-[7px] py-[2px] rounded-[4px]">
            {item.topTag}
          </span>
        )}
        <button
          type="button"
          aria-label="Պահպանել"
          onClick={(e) => {
            e.stopPropagation();
            onToggleLike(item.id);
          }}
          className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/90 flex items-center justify-center shadow-sm cursor-pointer"
        >
          <svg
            viewBox="0 0 24 24"
            strokeWidth="2"
            className={`w-[15px] h-[15px] transition-colors ${
              isLiked ? 'fill-[#ff2e63] stroke-[#ff2e63]' : 'fill-none stroke-[#555]'
            }`}
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>

        <div className="absolute bottom-2 left-2 flex flex-col items-start gap-1">
          {item.secondaryBadge && (
            <span className="bg-neutral-900/80 text-white text-[10px] font-semibold px-[7px] py-[2px] rounded-[4px] backdrop-blur-[2px]">
              {item.secondaryBadge}
            </span>
          )}
          {item.badge && (
            <span className={`text-[10px] px-[7px] py-[2px] rounded-[4px] ${badgeClasses}`}>
              {item.badge}
            </span>
          )}
          {item.extraBadge && (
            <span className="bg-emerald-500 text-white text-[9px] font-bold px-[6px] py-[2px] rounded-[10px]">
              {item.extraBadge}
            </span>
          )}
        </div>
      </div>

      <div className="px-3 pt-2.5 pb-3 flex flex-col flex-1">
        <div className="text-[15px] font-extrabold text-[#111] mb-1">
          {item.price}{' '}
          {item.period && (
            <span className="text-[11px] font-medium text-[#555]">{item.period}</span>
          )}
        </div>
        <h3 className="text-[12px] text-[#222] leading-[1.35] line-clamp-2 mb-1.5 min-h-[32px]">
          {item.title}
        </h3>
        <div
          className={`inline-flex items-center gap-1 text-[10.5px] font-semibold mb-1.5 ${
            item.statusType === 'amber' ? 'text-amber-600' : 'text-red-500'
          }`}
        >
          <span>{item.statusType === 'amber' ? '✦' : '▲'}</span>
          <span>{item.status}</span>
        </div>
        <div className="text-[11px] text-[#6b7280] mt-auto">{item.meta}</div>
        <div className="text-[11px] text-[#8c939d] mt-0.5">{item.location}</div>
      </div>
    </article>
  );
}

export default function AnsharjGuyq() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeType, setActiveType] = useState('house');
  const [activePage, setActivePage] = useState(1);
  const [likedIds, setLikedIds] = useState({});

  const toggleLike = (id) => {
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const q = searchQuery.toLowerCase().trim();
  const filteredTop = topListings.filter(
    (item) => item.title.toLowerCase().includes(q) || item.location.toLowerCase().includes(q)
  );
  const filteredRegular = regularListings.filter(
    (item) => item.title.toLowerCase().includes(q) || item.location.toLowerCase().includes(q)
  );

  return (
    <div className="min-h-screen bg-[#f6f7f9] text-[#1c1e21] text-[13px] leading-[1.35]">
      <div className="bg-[#111315] text-[#d1d5db] text-[11px] h-7 flex items-center">
        <div className="max-w-[1120px] w-full mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="bg-[#2a2d32] text-white px-2 py-0.5 rounded-[4px] font-medium">
              Առանց միջնորդի
            </span>
            <a href="#" className="hover:text-white">Կոմերցիոն</a>
            <a href="#" className="hover:text-white">Օրավարձով</a>
            <a href="#" className="hover:text-white inline-flex items-center gap-1">
              <span>Ամառանոց</span>
              <span className="bg-[#ff2e63] text-white text-[9px] font-bold px-[5px] py-[1px] rounded-[8px]">
                Նոր
              </span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-white">Օգնություն</a>
            <a href="#" className="hover:text-white">Տեղադրել հայտարարություն</a>
          </div>
        </div>
      </div>

      <header className="bg-white border-b border-[#e5e7eb] py-2.5 sticky top-0 z-50">
        <div className="max-w-[1120px] mx-auto px-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 flex-1">
            <a href="#" className="flex items-center gap-1.5 font-extrabold text-[26px] text-[#1c1e21] tracking-[-0.5px]">
              <div className="w-[26px] h-[26px] bg-[#0066ff] rounded-full grid grid-cols-[4px_10px] items-center justify-center gap-[2px] p-[5px]">
                <span className="w-[3.5px] h-[3.5px] bg-white rounded-full" />
                <span className="w-[10px] h-[2.5px] bg-white rounded-[2px]" />
                <span className="w-[3.5px] h-[3.5px] bg-white rounded-full" />
                <span className="w-[10px] h-[2.5px] bg-white rounded-[2px]" />
                <span className="w-[3.5px] h-[3.5px] bg-white rounded-full" />
                <span className="w-[10px] h-[2.5px] bg-white rounded-[2px]" />
              </div>
              <span>list</span>
            </a>

            <button
              type="button"
              className="flex items-center gap-2 bg-[#eef4ff] hover:bg-[#e0ecff] text-[#0066ff] px-3.5 py-2 rounded-[8px] font-semibold text-[13px] cursor-pointer"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
              <span>Բաժիններ</span>
            </button>

            <div className="flex-1 max-w-[520px] relative flex items-center">
              <svg
                className="w-4 h-4 absolute left-3"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#888"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Որոնում"
                className="w-full h-9 bg-[#f2f4f7] focus:bg-white border border-transparent focus:border-[#0066ff] rounded-[8px] pl-9 pr-9 text-[13px] outline-none transition-all"
              />
              <button
                type="button"
                title="Որոնում ըստ նկարի"
                className="absolute right-2.5 bg-transparent border-0 cursor-pointer flex items-center"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0066ff" strokeWidth="2">
                  <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                  <circle cx="12" cy="13" r="4" />
                </svg>
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              title="Պահպանված"
              className="p-1.5 rounded-[8px] hover:bg-[#f2f4f7] cursor-pointer flex"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="1.8">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
            </button>
            <button
              type="button"
              className="hidden sm:inline-block bg-white border border-[#d1d5db] px-3.5 py-[7px] rounded-[8px] font-semibold text-[12px] cursor-pointer"
            >
              Իմ էջը
            </button>
            <button
              type="button"
              className="bg-[#0066ff] hover:bg-[#0052cc] text-white px-4 py-2 rounded-[20px] font-semibold text-[12px] cursor-pointer"
            >
              Տեղադրել հայտարարություն
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1120px] mx-auto px-4">
        <section className="bg-white rounded-[14px] px-6 py-5 mt-4 shadow-[0_1px_4px_rgba(0,0,0,0.05)]">
          <h1 className="text-[18px] font-bold mb-3.5 text-[#111]">Գտեք ձեր տունը</h1>

          <div className="flex flex-wrap md:flex-nowrap items-center border border-[#dce1e7] rounded-[10px] p-1 bg-white mb-4">
            <div className="flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium text-[#333] hover:bg-gray-50 rounded-[6px] cursor-pointer whitespace-nowrap">
              <span>Գնել</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </div>
            <div className="w-[1px] h-[22px] bg-[#e5e7eb]" />
            <div className="flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium text-[#333] hover:bg-gray-50 rounded-[6px] cursor-pointer whitespace-nowrap">
              <span>Բնակարաններ</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </div>
            <div className="w-[1px] h-[22px] bg-[#e5e7eb]" />
            <div className="flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium text-[#333] hover:bg-gray-50 rounded-[6px] cursor-pointer whitespace-nowrap">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <line x1="9" y1="3" x2="9" y2="21" />
              </svg>
              <span>Սենյակներ</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </div>
            <div className="w-[1px] h-[22px] bg-[#e5e7eb]" />
            <div className="flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium text-[#333] hover:bg-gray-50 rounded-[6px] cursor-pointer whitespace-nowrap">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2">
                <line x1="12" y1="1" x2="12" y2="23" />
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
              <span>Գին</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </div>
            <div className="w-[1px] h-[22px] bg-[#e5e7eb]" />
            <div className="flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium text-[#333] hover:bg-gray-50 rounded-[6px] cursor-pointer whitespace-nowrap flex-1">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>Հայաստան</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </div>
            <button
              type="button"
              title="Լրացուցիչ ֆիլտրեր"
              className="bg-[#f2f4f7] w-9 h-9 rounded-[8px] flex items-center justify-center cursor-pointer mr-1.5"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#444" strokeWidth="2">
                <line x1="4" y1="21" x2="4" y2="14" />
                <line x1="4" y1="10" x2="4" y2="3" />
                <line x1="12" y1="21" x2="12" y2="12" />
                <line x1="12" y1="8" x2="12" y2="3" />
                <line x1="20" y1="21" x2="20" y2="16" />
                <line x1="20" y1="12" x2="20" y2="3" />
                <line x1="1" y1="14" x2="7" y2="14" />
                <line x1="9" y1="8" x2="15" y2="8" />
                <line x1="17" y1="16" x2="23" y2="16" />
              </svg>
            </button>
            <button
              type="button"
              className="bg-[#e8f1ff] hover:bg-[#d6e6ff] text-[#0066ff] px-[18px] py-[9px] rounded-[8px] font-bold text-[13px] cursor-pointer whitespace-nowrap"
            >
              Ցուցադրել 21 000+
            </button>
          </div>

          <p className="text-[12px] text-[#6b7280] mb-2.5">Ընտրեք գույքի տեսակը</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {propertyTypes.map((type) => (
              <div
                key={type.id}
                onClick={() => setActiveType(type.id)}
                className={`rounded-[10px] p-2.5 flex flex-col items-center gap-2 cursor-pointer border transition-all ${
                  activeType === type.id
                    ? 'border-[#0066ff] bg-[#f4f8ff]'
                    : 'bg-[#f8f9fb] border-[#eef0f3] hover:border-[#0066ff] hover:bg-[#f4f8ff]'
                }`}
              >
                <div className="w-[90px] h-[54px] rounded-[6px] overflow-hidden">
                  <img src={type.image} alt={type.label} className="w-full h-full object-cover" />
                </div>
                <span className="text-[12px] font-semibold text-[#222]">{type.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <div className="flex items-center gap-1.5 mb-3.5">
            <h2 className="text-[16px] font-bold text-[#111]">Թոփ հայտարարություններ</h2>
            <span title="Վճարովի առաջխաղացում" className="text-[#9ca3af] text-[13px] cursor-help">
              ⓘ
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3.5">
            {filteredTop.map((item) => (
              <ListingCard
                key={item.id}
                item={item}
                isLiked={!!likedIds[item.id]}
                onToggleLike={toggleLike}
              />
            ))}
          </div>
        </section>

        <section className="my-[26px] min-h-[145px] rounded-[14px] bg-[linear-gradient(125deg,#2563eb_0%,#3b82f6_52%,#facc15_52.3%,#fde047_100%)] relative overflow-hidden flex flex-col sm:flex-row items-center justify-between px-6 sm:px-9 py-4 gap-4 shadow-[0_4px_14px_rgba(37,99,235,0.15)]">
          <div className="z-10 flex flex-col gap-1.5">
            <div className="flex items-center gap-2.5">
              <div className="flex flex-col text-white text-[24px] font-extrabold leading-[1.12] drop-shadow">
                <span>Այստեղ կարող է</span>
                <span>լինել Ձեր</span>
                <span className="inline-block bg-[#111] text-white px-3 py-0.5 rounded-[6px] text-[26px] mt-0.5 w-fit">
                  ԳՈՎԱԶԴԸ
                </span>
              </div>
              <svg width="60" height="60" viewBox="0 0 100 100" fill="none">
                <path d="M80 10 C 40 15, 25 45, 30 80" stroke="#111" strokeWidth="6" strokeLinecap="round" />
                <path d="M15 65 L 30 83 L 46 66" stroke="#111" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="flex flex-col text-[#111] text-[12px] bg-white/85 px-2.5 py-1 rounded-[6px] w-fit">
              <strong>Կարող է և չլինել</strong>
              <span>Ամեն ինչ ձեզնից է կախված</span>
            </div>
          </div>

          <div className="w-[210px] h-[130px] z-10">
            <img
              src="https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=350&q=80"
              alt="Megaphone"
              className="w-full h-full object-cover rounded-[12px] shadow-[-6px_6px_16px_rgba(0,0,0,0.2)]"
            />
          </div>
        </section>

        <section className="mt-6">
          <div className="flex items-center gap-1.5 mb-3.5">
            <h2 className="text-[16px] font-bold text-[#111]">Սովորական հայտարարություններ</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3.5">
            {filteredRegular.map((item) => (
              <ListingCard
                key={item.id}
                item={item}
                isLiked={!!likedIds[item.id]}
                onToggleLike={toggleLike}
              />
            ))}
          </div>
        </section>

        <nav className="flex justify-center items-center gap-1.5 my-8 mb-10">
          {[1, 2, 3, 4, 5, 6, 7].map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => setActivePage(num)}
              className={`h-8 min-w-8 px-2.5 rounded-[6px] text-[12px] font-semibold cursor-pointer border ${
                activePage === num
                  ? 'bg-[#111] text-white border-[#111]'
                  : 'bg-white text-[#333] border-[#e5e7eb] hover:bg-gray-100'
              }`}
            >
              {num}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setActivePage((p) => (p < 7 ? p + 1 : 1))}
            className="h-8 px-2.5 rounded-[6px] text-[12px] font-semibold cursor-pointer border bg-white text-[#333] border-[#e5e7eb] hover:bg-gray-100"
          >
            Հաջորդը ›
          </button>
        </nav>
      </main>

      <footer className="bg-white border-t border-[#e5e7eb] py-[18px] text-[12px] text-[#6b7280]">
        <div className="max-w-[1120px] mx-auto px-4 flex justify-between items-center">
          <span>© 2005-2026 List.am</span>
          <div className="flex gap-5">
            <a href="#" className="hover:text-[#111]">Տեղեկանք</a>
            <a href="#" className="hover:text-[#111]">Հետադարձ կապ</a>
            <a href="#" className="hover:text-[#111]">Օգտագործման համաձայնագիր</a>
          </div>
        </div>
      </footer>
    </div>
  );
}