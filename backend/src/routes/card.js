// src/routes/card.js
const { PrismaClient } = require('@prisma/client');
const { Router } = require('express');

const prisma = new PrismaClient();

const router = Router();

// ✅ УМНЫЙ парсер строк/JSON
const parseField = (field) => {
  if (!field) return null;
  
  // Если это уже массив — возвращаем
  if (Array.isArray(field)) return field;
  
  try {
    // Пробуем JSON
    return JSON.parse(field);
  } catch {
    // Fallback — разделяем по запятой
    return field.split(',').map(img => img.trim()).filter(Boolean);
  }
};

router.get('/', async (req, res) => {
  try {
    const cards = await prisma.card.findMany(
      { include: { 
        apartments: true  
      }}
    );
    
    const cardsParsed = cards.map(card => ({
      ...card,
      img: parseField(card.img),
      amenities: parseField(card.amenities),
      termsPurchase: parseField(card.termsPurchase),
      apartments: card.apartments.map(ap => ({
        ...ap,
        complexImg: parseField(ap.complexImg),
        complexAmenities: parseField(ap.complexAmenities)
         // вот это добавляем
      }))
    }));
    
    res.json(cardsParsed);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Ошибка БД' });
  }
});

router.get('/:name', async (req, res) => {
  try {
    const { name } = req.params;
    const card = await prisma.card.findUnique({ where: { name }, include: { apartments: true } });
    
    if (!card) return res.status(404).json({ error: 'Не найдено' });
    
    const cardParsed = {
      ...card,
      img: parseField(card.img),
      amenities: parseField(card.amenities),
      termsPurchase: parseField(card.termsPurchase),
      apartments: card.apartments.map(ap => ({
        ...ap,
        complexImg: parseField(ap.complexImg),
        complexAmenities: parseField(ap.complexAmenities)
      }))
    };
    
    res.json(cardParsed);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Ошибка БД' });
  }
});



router.patch('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title } = req.body;
    
    const updatedCard = await prisma.card.update({
      where: { id: Number(id) },
      data: { title: title || null }
    });
    
    res.json({ success: true, card: updatedCard });
  } catch (error) {
    console.error('PATCH error:', error);
    res.status(500).json({ error: 'Ошибка обновления' });
  }
});

router.patch('/apartments/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { complexDiscrib } = req.body;
    
    const updatedApartment = await prisma.apartment.update({
      where: { id: Number(id) },
      data: { complexDiscrib: complexDiscrib || null }
    });
    
    res.json({ success: true, apartment: updatedApartment });
  } catch (error) {
    console.error('PATCH apartment error:', error);
    res.status(500).json({ error: 'Ошибка обновления квартиры' });
  }
});


module.exports = router;
