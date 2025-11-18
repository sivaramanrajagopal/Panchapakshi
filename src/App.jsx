import React, { useState, useEffect } from 'react';
import { Sun, Moon, Bird, Star, ChevronDown, ChevronUp, Info } from 'lucide-react';

const PanchapakshiApp = () => {
  const [selectedNakshatra, setSelectedNakshatra] = useState('Ashwini');
  const [selectedBirthPaksha, setSelectedBirthPaksha] = useState('waxing');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeTab, setActiveTab] = useState('vulture');
  const [expandedJamas, setExpandedJamas] = useState({});
  const [language, setLanguage] = useState('en');

  const nakshatras = [
    'Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira', 'Ardra',
    'Punarvasu', 'Pushya', 'Aslesha', 'Magha', 'Purva Phalguni', 'Uttara Phalguni',
    'Hasta', 'Chitra', 'Swati', 'Vishakha', 'Anuradha', 'Jyeshta',
    'Moola', 'Purva Ashadha', 'Uttara Ashadha', 'Shravana', 'Dhanishta',
    'Shatabhisha', 'Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati'
  ];

  const birds = {
    vulture: { name: 'Vulture', tamil: 'வல்லூறு', key: 'Valluru', icon: '🦅', color: 'bg-amber-600' },
    owl: { name: 'Owl', tamil: 'ஆந்தை', key: 'Aandhai', icon: '🦉', color: 'bg-indigo-600' },
    crow: { name: 'Crow', tamil: 'காகம்', key: 'Kakam', icon: '🐦‍⬛', color: 'bg-gray-800' },
    cock: { name: 'Cock', tamil: 'கோழி', key: 'Kozhi', icon: '🐓', color: 'bg-red-600' },
    peacock: { name: 'Peacock', tamil: 'மயில்', key: 'Mayil', icon: '🦚', color: 'bg-blue-600' }
  };

  // Authentic bird relationships from Tamil sources
  const birdRelationships = {
    vulture: { friends: ['peacock', 'owl'], enemies: ['crow', 'cock'] },
    owl: { friends: ['vulture', 'crow'], enemies: ['cock', 'peacock'] },
    crow: { friends: ['cock', 'owl'], enemies: ['vulture', 'peacock'] },
    cock: { friends: ['owl', 'peacock'], enemies: ['vulture'] },
    peacock: { friends: ['vulture', 'cock'], enemies: ['owl', 'crow'] }
  };

  const activities = {
    'ஆட்சி': { name: 'Ruling', tamil: 'ஆட்சி', power: 100, color: 'bg-green-600', hex: '#16a34a' },
    'நடத்துதல்': { name: 'Walking', tamil: 'நடத்துதல்', power: 80, color: 'bg-blue-500', hex: '#3b82f6' },
    'உண்ணுதல்': { name: 'Eating', tamil: 'உண்ணுதல்', power: 40, color: 'bg-yellow-500', hex: '#eab308' },
    'உறக்கம்': { name: 'Sleeping', tamil: 'உறக்கம்', power: 20, color: 'bg-purple-500', hex: '#a855f7' },
    'இறப்பு': { name: 'Dying', tamil: 'இறப்பு', power: 0, color: 'bg-red-700', hex: '#b91c1c' }
  };

  const translations = {
    en: {
      title: 'Authentic Panchapakshi',
      tagline: 'Panchapakshi Shastram • Based on Tamil Siddha Texts',
      date: 'Date',
      day: 'Day',
      paksha: 'Paksha',
      tithi: 'Tithi',
      birthNakshatra: 'Birth Nakshatra',
      birthPaksha: 'Birth Paksha',
      birthBird: 'Your Birth Bird',
      friends: 'Friends',
      enemies: 'Enemies',
      infoTitle: 'Authentic Tamil Calculations',
      infoDescription: 'Sub-periods follow traditional bird sequences with duration patterns fixed for day/night and waxing/waning phases.',
      daySchedule: 'Day Schedule (6:00 AM - 6:00 PM)',
      nightSchedule: 'Night Schedule (6:00 PM - 6:00 AM)',
      authenticSubPeriods: 'Authentic Sub-Periods',
      jamaLabel: 'Jama',
      mainLabel: 'Main',
      subLabel: 'Sub',
      qualityLabel: 'Quality',
      minutesSuffix: 'min',
      legendSubBird: 'Sub-Bird Sequences (Fixed Pattern: Self, then +3 each step)',
      legendActivityPower: 'Activity Power (Tamil Siddha System)',
      legendQuality: 'Quality Rating Formula',
      legendHowToHeading: '💡 How to use',
      howToText: 'Each Jama (2h 24m) shows your bird’s main activity. Expand to see five authentic sub-periods with power and relationship insights.',
      birthBirdNote: 'This is your birth bird! Follow this schedule for best results.',
      toggleLabel: 'தமிழில் காண்க',
      toggleAria: 'Switch to Tamil',
      pakshaWaxing: 'Waxing',
      pakshaWaning: 'Waning',
      pakshaOptionWaxing: 'Waxing (வளர்பிறை)',
      pakshaOptionWaning: 'Waning (தேய்பிறை)'
    },
    ta: {
      title: 'அசல் பஞ்சபக்ஷி',
      tagline: 'பஞ்சபக்ஷி சாஸ்திரம் • தமிழ் சித்தர் மரபில்',
      date: 'தேதி',
      day: 'நாள்',
      paksha: 'பக்ஷம்',
      tithi: 'திதி',
      birthNakshatra: 'பிறப்பு நட்சத்திரம்',
      birthPaksha: 'பிறப்பு பக்ஷம்',
      birthBird: 'உங்கள் பிறப்பு பறவை',
      friends: 'நண்பர்கள்',
      enemies: 'எதிரிகள்',
      infoTitle: 'அசல் தமிழ் கணக்கீடுகள்',
      infoDescription: 'உப-காலங்கள் மரபு வரிசைப்படி கணக்கிடப்படுகின்றன; பகல்/இரவு மற்றும் வளர்பிறை/தேய்பிறை நிலைகளைப் பொறுத்து நேரங்கள் நிலையானவை.',
      daySchedule: 'பகல் அட்டவணை (காலை 6 - மாலை 6)',
      nightSchedule: 'இரவு அட்டவணை (மாலை 6 - காலை 6)',
      authenticSubPeriods: 'அசல் உப-காலங்கள்',
      jamaLabel: 'ஜாமம்',
      mainLabel: 'முதன்மை',
      subLabel: 'உப',
      qualityLabel: 'தர மதிப்பீடு',
      minutesSuffix: 'நிமி',
      legendSubBird: 'உப-பறவை வரிசைகள் (சுயம் தொடங்கி ஒவ்வொரு +3 படி)',
      legendActivityPower: 'செயற்பாட்டு வலிமை (தமிழ் சித்தர் முறை)',
      legendQuality: 'தர கணக்கு சூத்திரம்',
      legendHowToHeading: '💡 எப்படி பயன்படுத்துவது',
      howToText: 'ஒவ்வொரு ஜாமமும் 2 மணி 24 நிமிடங்கள். விரிவாக்கம் செய்து அசல் உப-காலங்கள், பறவை உறவு, மற்றும் வலிமைகளைப் பாருங்கள்.',
      birthBirdNote: 'இது உங்கள் பிறப்பு பறவை! சிறந்த பலன்களுக்கு இந்த அட்டவணையைப் பின்பற்றவும்.',
      toggleLabel: 'ஆங்கிலத்தில் காண்க',
      toggleAria: 'Switch to English',
      pakshaWaxing: 'வளர்பிறை',
      pakshaWaning: 'தேய்பிறை',
      pakshaOptionWaxing: 'வளர்பிறை (Waxing)',
      pakshaOptionWaning: 'தேய்பிறை (Waning)'
    }
  };

  const qualityLabels = {
    en: {
      'Very Good': 'Very Good',
      Good: 'Good',
      Average: 'Average',
      Bad: 'Bad',
      'Very Bad': 'Very Bad'
    },
    ta: {
      'Very Good': 'மிகவும் நல்லது',
      Good: 'நல்லது',
      Average: 'சராசரி',
      Bad: 'மோசம்',
      'Very Bad': 'மிகவும் மோசம்'
    }
  };

  const tamilNakshatraNames = {
    Ashwini: 'அஸ்வினி',
    Bharani: 'பரணி',
    Krittika: 'கார்த்திகை',
    Rohini: 'ரோஹிணி',
    Mrigashira: 'மிருகசீரிடம்',
    Ardra: 'திருவாதிரை',
    Punarvasu: 'புனர்பூசம்',
    Pushya: 'பூசம்',
    Aslesha: 'ஆயில்யம்',
    Magha: 'மகம்',
    'Purva Phalguni': 'பூரம்',
    'Uttara Phalguni': 'உத்திரம்',
    Hasta: 'ஹஸ்தம்',
    Chitra: 'சித்திரை',
    Swati: 'சுவாதி',
    Vishakha: 'விசாகம்',
    Anuradha: 'அனுஷம்',
    Jyeshta: 'கேட்டை',
    Moola: 'மூலம்',
    'Purva Ashadha': 'பூராடம்',
    'Uttara Ashadha': 'உத்திராடம்',
    Shravana: 'திருவோணம்',
    Dhanishta: 'அவிட்டம்',
    Shatabhisha: 'சதயம்',
    'Purva Bhadrapada': 'பூரட்டாதி',
    'Uttara Bhadrapada': 'உத்திரட்டாதி',
    Revati: 'ரேவதி'
  };

  const relationshipLabels = {
    en: { same: 'Self', friend: 'Friend', enemy: 'Enemy', neutral: 'Neutral' },
    ta: { same: 'சுயம்', friend: 'நண்பன்', enemy: 'எதிரி', neutral: 'நடுநிலை' }
  };

  const text = translations[language];
  const formatActivityName = (activityKey) =>
    language === 'ta' ? activities[activityKey].tamil : activities[activityKey].name;
  const formatBirdName = (birdKey) =>
    language === 'ta' ? birds[birdKey].tamil : birds[birdKey].name;
  const formatNakshatraName = (nakshatra) =>
    language === 'ta' ? (tamilNakshatraNames[nakshatra] || nakshatra) : nakshatra;
  const formatDayName = (date) => {
    const dayIndex = date.getDay();
    const englishDays = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
    const tamilDays = ['ஞாயிறு','திங்கள்','செவ்வாய்','புதன்','வியாழன்','வெள்ளி','சனி'];
    return language === 'ta' ? tamilDays[dayIndex] : englishDays[dayIndex];
  };
  const formatQuality = (rating) => qualityLabels[language][rating] || rating;
  const pakshaLabel = (isWaxing) =>
    isWaxing ? text.pakshaWaxing : text.pakshaWaning;
  const pakshaOptionLabels = language === 'ta'
    ? { waxing: 'வளர்பிறை', waning: 'தேய்பிறை' }
    : { waxing: 'Waxing (வளர்பிறை)', waning: 'Waning (தேய்பிறை)' };
  const legendRows = [
    { key: 'vulture', sequence: ['vulture', 'cock', 'owl', 'peacock', 'crow'] },
    { key: 'owl', sequence: ['owl', 'peacock', 'crow', 'vulture', 'cock'] },
    { key: 'crow', sequence: ['crow', 'vulture', 'cock', 'owl', 'peacock'] },
    { key: 'cock', sequence: ['cock', 'owl', 'peacock', 'crow', 'vulture'] },
    { key: 'peacock', sequence: ['peacock', 'crow', 'vulture', 'cock', 'owl'] }
  ];

  const toggleLanguage = () =>
    setLanguage((prev) => (prev === 'en' ? 'ta' : 'en'));
  const renderStars = (score) => {
    const filled = Math.min(5, Math.max(1, Math.round((score / 10) * 5)));
    const empty = 5 - filled;
    return (
      <span aria-hidden="true" className="ml-1 text-yellow-500">
        {'★'.repeat(filled)}
        {'☆'.repeat(empty)}
      </span>
    );
  };

  // Authentic sub-period durations from Tamil texts
  const subPeriodPatterns = {
    dayWaxing: [
      { activity: 'உண்ணுதல்', duration: 30 },
      { activity: 'நடத்துதல்', duration: 36 },
      { activity: 'ஆட்சி', duration: 48 },
      { activity: 'உறக்கம்', duration: 18 },
      { activity: 'இறப்பு', duration: 12 }
    ],
    nightWaxing: [
      { activity: 'உண்ணுதல்', duration: 30 },
      { activity: 'ஆட்சி', duration: 48 },
      { activity: 'இறப்பு', duration: 12 },
      { activity: 'நடத்துதல்', duration: 36 },
      { activity: 'உறக்கம்', duration: 18 }
    ],
    dayWaning: [
      { activity: 'உண்ணுதல்', duration: 30 },
      { activity: 'இறப்பு', duration: 12 },
      { activity: 'உறக்கம்', duration: 18 },
      { activity: 'ஆட்சி', duration: 48 },
      { activity: 'நடத்துதல்', duration: 36 }
    ],
    nightWaning: [
      { activity: 'உண்ணுதல்', duration: 30 },
      { activity: 'உறக்கம்', duration: 18 },
      { activity: 'நடத்துதல்', duration: 36 },
      { activity: 'இறப்பு', duration: 12 },
      { activity: 'ஆட்சி', duration: 48 }
    ]
  };

  // Authentic bird sequences from Tamil texts
  const birdSequences = {
    dayWaxing: ['vulture', 'owl', 'crow', 'cock', 'peacock'],
    nightWaxing: ['vulture', 'peacock', 'cock', 'crow', 'owl'],
    dayWaning: ['vulture', 'crow', 'peacock', 'owl', 'cock'],
    nightWaning: ['vulture', 'cock', 'owl', 'peacock', 'crow']
  };

  // Get bird relationship status
  const getBirdRelationship = (bird1, bird2) => {
    if (bird1 === bird2) return 'same';
    if (birdRelationships[bird1]?.friends.includes(bird2)) return 'friend';
    if (birdRelationships[bird1]?.enemies.includes(bird2)) return 'enemy';
    return 'neutral';
  };

  // Calculate quality rating - Authentic Panchapakshi system (Very Conservative)
  const calculateQuality = (mainPower, subPower, relationship) => {
    // Traditional Panchapakshi emphasizes extreme caution
    // A period is only "Very Good" when BOTH main and sub are strong
    
    // Base calculation
    let combined = (mainPower + subPower) / 2;
    
    // Apply relationship multiplier
    if (relationship === 'same') {
      combined *= 1.5;
    } else if (relationship === 'friend') {
      combined *= 1.2;
    } else if (relationship === 'enemy') {
      combined *= 0.7;
    }
    
    // Cap at 100
    combined = Math.min(100, combined);
    
    // CRITICAL: When main activity is Dying (0%), apply very severe constraints
    if (mainPower === 0) {
      if (relationship === 'enemy') {
        combined = Math.min(combined, 14); // Always "Very Bad"
      } else if (relationship === 'friend') {
        if (subPower >= 80) {
          combined = Math.min(combined, 20); // "Bad"
        } else if (subPower >= 40) {
          combined = Math.min(combined, 32); // "Average"
        } else {
          combined = Math.min(combined, 20); // "Bad"
        }
      } else {
        combined = Math.min(combined, 14); // "Very Bad"
      }
    } else if (mainPower === 20) {
      // Sleeping main period: Heavily constrained
      combined = Math.min(combined, 45); // Cap below "Good"
    }
    
    // CONSERVATIVE RULE: For quality to be "Very Good", BOTH activities should be strong
    // If either activity is weak (≤40%), cap at "Good" or lower
    if (combined >= 70) {
      // Check if we really deserve "Very Good"
      if (mainPower <= 40 || subPower <= 40) {
        // At least one activity is weak - cap at "Good" (60) or "Average" (45)
        if (relationship === 'friend') {
          combined = Math.min(combined, 60); // "Good" at best
        } else {
          combined = Math.min(combined, 45); // "Average" at best
        }
      }
    }
    
    // Convert to quality rating (traditional Panchapakshi thresholds)
    if (combined >= 70) return { rating: 'Very Good', stars: 10, color: 'text-green-600', bgColor: 'bg-green-50' };
    if (combined >= 50) return { rating: 'Good', stars: 7, color: 'text-blue-600', bgColor: 'bg-blue-50' };
    if (combined >= 30) return { rating: 'Average', stars: 5, color: 'text-yellow-600', bgColor: 'bg-yellow-50' };
    if (combined >= 15) return { rating: 'Bad', stars: 2, color: 'text-orange-600', bgColor: 'bg-orange-50' };
    return { rating: 'Very Bad', stars: 1, color: 'text-red-600', bgColor: 'bg-red-50' };
  };

  // Nakshatra to Bird mapping
  const getNakshtraBird = (nakshatra, isWaxing) => {
    const waxing = {
      'Ashwini': 'vulture', 'Bharani': 'vulture', 'Krittika': 'vulture', 'Rohini': 'vulture', 'Mrigashira': 'vulture',
      'Ardra': 'owl', 'Punarvasu': 'owl', 'Pushya': 'owl', 'Aslesha': 'owl', 'Magha': 'owl', 'Purva Phalguni': 'owl',
      'Uttara Phalguni': 'crow', 'Hasta': 'crow', 'Chitra': 'crow', 'Swati': 'crow', 'Vishakha': 'crow',
      'Anuradha': 'cock', 'Jyeshta': 'cock', 'Moola': 'cock', 'Purva Ashadha': 'cock', 'Uttara Ashadha': 'cock',
      'Shravana': 'peacock', 'Dhanishta': 'peacock', 'Shatabhisha': 'peacock', 'Purva Bhadrapada': 'peacock', 'Uttara Bhadrapada': 'peacock', 'Revati': 'peacock'
    };
    const waning = {
      'Ashwini': 'peacock', 'Bharani': 'peacock', 'Krittika': 'peacock', 'Rohini': 'peacock', 'Mrigashira': 'peacock',
      'Ardra': 'cock', 'Punarvasu': 'cock', 'Pushya': 'cock', 'Aslesha': 'cock', 'Magha': 'cock', 'Purva Phalguni': 'cock',
      'Uttara Phalguni': 'crow', 'Hasta': 'crow', 'Chitra': 'crow', 'Swati': 'crow', 'Vishakha': 'crow',
      'Anuradha': 'owl', 'Jyeshta': 'owl', 'Moola': 'owl', 'Purva Ashadha': 'owl', 'Uttara Ashadha': 'owl',
      'Shravana': 'vulture', 'Dhanishta': 'vulture', 'Shatabhisha': 'vulture', 'Purva Bhadrapada': 'vulture', 'Uttara Bhadrapada': 'vulture', 'Revati': 'vulture'
    };
    return isWaxing ? waxing[nakshatra] : waning[nakshatra];
  };

  // Moon phase calculation
  const calculateMoonPhase = (date) => {
    const refNewMoon = new Date(2000, 0, 6);
    const daysSince = (date - refNewMoon) / (1000 * 60 * 60 * 24);
    const moonAge = daysSince % 29.53058867;
    return {
      isWaxing: moonAge <= 14.765294335,
      phase: moonAge <= 14.765294335 ? 'Waxing (வளர்பிறை)' : 'Waning (தேய்பிறை)',
      tithi: Math.floor(moonAge <= 14.765294335 ? moonAge : moonAge - 14.765294335) + 1
    };
  };

  // Complete authentic data from JSON
  const panchapakshiData = {"krishna":{"Sunday":{"day":[{"Kozhi":"உண்ணுதல்","Valluru":"நடத்துதல்","Aandhai":"இறப்பு","Mayil":"உறக்கம்","Kakam":"ஆட்சி"},{"Kozhi":"இறப்பு","Valluru":"உண்ணுதல்","Aandhai":"உறக்கம்","Mayil":"ஆட்சி","Kakam":"நடத்துதல்"},{"Kozhi":"உறக்கம்","Valluru":"இறப்பு","Aandhai":"ஆட்சி","Mayil":"நடத்துதல்","Kakam":"உண்ணுதல்"},{"Kozhi":"ஆட்சி","Valluru":"உறக்கம்","Aandhai":"நடத்துதல்","Mayil":"உண்ணுதல்","Kakam":"இறப்பு"},{"Kozhi":"நடத்துதல்","Valluru":"ஆட்சி","Aandhai":"உண்ணுதல்","Mayil":"இறப்பு","Kakam":"உறக்கம்"}],"night":[{"Kozhi":"நடத்துதல்","Valluru":"உண்ணுதல்","Aandhai":"ஆட்சி","Mayil":"உறக்கம்","Kakam":"இறப்பு"},{"Kozhi":"இறப்பு","Valluru":"உறக்கம்","Aandhai":"உண்ணுதல்","Mayil":"நடத்துதல்","Kakam":"ஆட்சி"},{"Kozhi":"ஆட்சி","Valluru":"நடத்துதல்","Aandhai":"உறக்கம்","Mayil":"இறப்பு","Kakam":"உண்ணுதல்"},{"Kozhi":"உண்ணுதல்","Valluru":"இறப்பு","Aandhai":"நடத்துதல்","Mayil":"ஆட்சி","Kakam":"உறக்கம்"},{"Kozhi":"உறக்கம்","Valluru":"ஆட்சி","Aandhai":"இறப்பு","Mayil":"உண்ணுதல்","Kakam":"நடத்துதல்"}]},"Tuesday":{"day":[{"Kozhi":"உண்ணுதல்","Valluru":"நடத்துதல்","Aandhai":"இறப்பு","Mayil":"உறக்கம்","Kakam":"ஆட்சி"},{"Kozhi":"இறப்பு","Valluru":"உண்ணுதல்","Aandhai":"உறக்கம்","Mayil":"ஆட்சி","Kakam":"நடத்துதல்"},{"Kozhi":"உறக்கம்","Valluru":"இறப்பு","Aandhai":"ஆட்சி","Mayil":"நடத்துதல்","Kakam":"உண்ணுதல்"},{"Kozhi":"ஆட்சி","Valluru":"உறக்கம்","Aandhai":"நடத்துதல்","Mayil":"உண்ணுதல்","Kakam":"இறப்பு"},{"Kozhi":"நடத்துதல்","Valluru":"ஆட்சி","Aandhai":"உண்ணுதல்","Mayil":"இறப்பு","Kakam":"உறக்கம்"}],"night":[{"Kozhi":"நடத்துதல்","Valluru":"உண்ணுதல்","Aandhai":"ஆட்சி","Mayil":"உறக்கம்","Kakam":"இறப்பு"},{"Kozhi":"இறப்பு","Valluru":"உறக்கம்","Aandhai":"உண்ணுதல்","Mayil":"நடத்துதல்","Kakam":"ஆட்சி"},{"Kozhi":"ஆட்சி","Valluru":"நடத்துதல்","Aandhai":"உறக்கம்","Mayil":"இறப்பு","Kakam":"உண்ணுதல்"},{"Kozhi":"உண்ணுதல்","Valluru":"இறப்பு","Aandhai":"நடத்துதல்","Mayil":"ஆட்சி","Kakam":"உறக்கம்"},{"Kozhi":"உறக்கம்","Valluru":"ஆட்சி","Aandhai":"இறப்பு","Mayil":"உண்ணுதல்","Kakam":"நடத்துதல்"}]},"Monday":{"day":[{"Kozhi":"ஆட்சி","Valluru":"உறக்கம்","Aandhai":"நடத்துதல்","Mayil":"உண்ணுதல்","Kakam":"இறப்பு"},{"Kozhi":"நடத்துதல்","Valluru":"ஆட்சி","Aandhai":"உண்ணுதல்","Mayil":"இறப்பு","Kakam":"உறக்கம்"},{"Kozhi":"உண்ணுதல்","Valluru":"நடத்துதல்","Aandhai":"இறப்பு","Mayil":"உறக்கம்","Kakam":"ஆட்சி"},{"Kozhi":"இறப்பு","Valluru":"உண்ணுதல்","Aandhai":"உறக்கம்","Mayil":"ஆட்சி","Kakam":"நடத்துதல்"},{"Kozhi":"உறக்கம்","Valluru":"இறப்பு","Aandhai":"ஆட்சி","Mayil":"நடத்துதல்","Kakam":"உண்ணுதல்"}],"night":[{"Kozhi":"உண்ணுதல்","Valluru":"இறப்பு","Aandhai":"நடத்துதல்","Mayil":"ஆட்சி","Kakam":"உறக்கம்"},{"Kozhi":"உறக்கம்","Valluru":"ஆட்சி","Aandhai":"இறப்பு","Mayil":"உண்ணுதல்","Kakam":"நடத்துதல்"},{"Kozhi":"நடத்துதல்","Valluru":"உண்ணுதல்","Aandhai":"ஆட்சி","Mayil":"உறக்கம்","Kakam":"இறப்பு"},{"Kozhi":"இறப்பு","Valluru":"உறக்கம்","Aandhai":"உண்ணுதல்","Mayil":"நடத்துதல்","Kakam":"ஆட்சி"},{"Kozhi":"ஆட்சி","Valluru":"நடத்துதல்","Aandhai":"உறக்கம்","Mayil":"இறப்பு","Kakam":"உண்ணுதல்"}]},"Saturday":{"day":[{"Kozhi":"ஆட்சி","Valluru":"உறக்கம்","Aandhai":"நடத்துதல்","Mayil":"உண்ணுதல்","Kakam":"இறப்பு"},{"Kozhi":"நடத்துதல்","Valluru":"ஆட்சி","Aandhai":"உண்ணுதல்","Mayil":"இறப்பு","Kakam":"உறக்கம்"},{"Kozhi":"உண்ணுதல்","Valluru":"நடத்துதல்","Aandhai":"இறப்பு","Mayil":"உறக்கம்","Kakam":"ஆட்சி"},{"Kozhi":"இறப்பு","Valluru":"உண்ணுதல்","Aandhai":"உறக்கம்","Mayil":"ஆட்சி","Kakam":"நடத்துதல்"},{"Kozhi":"உறக்கம்","Valluru":"இறப்பு","Aandhai":"ஆட்சி","Mayil":"நடத்துதல்","Kakam":"உண்ணுதல்"}],"night":[{"Kozhi":"உண்ணுதல்","Valluru":"இறப்பு","Aandhai":"நடத்துதல்","Mayil":"ஆட்சி","Kakam":"உறக்கம்"},{"Kozhi":"உறக்கம்","Valluru":"ஆட்சி","Aandhai":"இறப்பு","Mayil":"உண்ணுதல்","Kakam":"நடத்துதல்"},{"Kozhi":"நடத்துதல்","Valluru":"உண்ணுதல்","Aandhai":"ஆட்சி","Mayil":"உறக்கம்","Kakam":"இறப்பு"},{"Kozhi":"இறப்பு","Valluru":"உறக்கம்","Aandhai":"உண்ணுதல்","Mayil":"நடத்துதல்","Kakam":"ஆட்சி"},{"Kozhi":"ஆட்சி","Valluru":"நடத்துதல்","Aandhai":"உறக்கம்","Mayil":"இறப்பு","Kakam":"உண்ணுதல்"}]},"Wednesday":{"day":[{"Kozhi":"உறக்கம்","Valluru":"இறப்பு","Aandhai":"ஆட்சி","Mayil":"நடத்துதல்","Kakam":"உண்ணுதல்"},{"Kozhi":"ஆட்சி","Valluru":"உறக்கம்","Aandhai":"நடத்துதல்","Mayil":"உண்ணுதல்","Kakam":"இறப்பு"},{"Kozhi":"நடத்துதல்","Valluru":"ஆட்சி","Aandhai":"உண்ணுதல்","Mayil":"இறப்பு","Kakam":"உறக்கம்"},{"Kozhi":"உண்ணுதல்","Valluru":"நடத்துதல்","Aandhai":"இறப்பு","Mayil":"உறக்கம்","Kakam":"ஆட்சி"},{"Kozhi":"இறப்பு","Valluru":"உண்ணுதல்","Aandhai":"உறக்கம்","Mayil":"ஆட்சி","Kakam":"நடத்துதல்"}],"night":[{"Kozhi":"இறப்பு","Valluru":"உறக்கம்","Aandhai":"உண்ணுதல்","Mayil":"நடத்துதல்","Kakam":"ஆட்சி"},{"Kozhi":"ஆட்சி","Valluru":"நடத்துதல்","Aandhai":"உறக்கம்","Mayil":"இறப்பு","Kakam":"உண்ணுதல்"},{"Kozhi":"உண்ணுதல்","Valluru":"இறப்பு","Aandhai":"நடத்துதல்","Mayil":"ஆட்சி","Kakam":"உறக்கம்"},{"Kozhi":"உறக்கம்","Valluru":"ஆட்சி","Aandhai":"இறப்பு","Mayil":"உண்ணுதல்","Kakam":"நடத்துதல்"},{"Kozhi":"நடத்துதல்","Valluru":"உண்ணுதல்","Aandhai":"ஆட்சி","Mayil":"உறக்கம்","Kakam":"இறப்பு"}]},"Thursday":{"day":[{"Kozhi":"நடத்துதல்","Valluru":"ஆட்சி","Aandhai":"உண்ணுதல்","Mayil":"இறப்பு","Kakam":"உறக்கம்"},{"Kozhi":"உண்ணுதல்","Valluru":"நடத்துதல்","Aandhai":"இறப்பு","Mayil":"உறக்கம்","Kakam":"ஆட்சி"},{"Kozhi":"இறப்பு","Valluru":"உண்ணுதல்","Aandhai":"உறக்கம்","Mayil":"ஆட்சி","Kakam":"நடத்துதல்"},{"Kozhi":"உறக்கம்","Valluru":"இறப்பு","Aandhai":"ஆட்சி","Mayil":"நடத்துதல்","Kakam":"உண்ணுதல்"},{"Kozhi":"ஆட்சி","Valluru":"உறக்கம்","Aandhai":"நடத்துதல்","Mayil":"உண்ணுதல்","Kakam":"இறப்பு"}],"night":[{"Kozhi":"ஆட்சி","Valluru":"நடத்துதல்","Aandhai":"உறக்கம்","Mayil":"இறப்பு","Kakam":"உண்ணுதல்"},{"Kozhi":"உண்ணுதல்","Valluru":"இறப்பு","Aandhai":"நடத்துதல்","Mayil":"ஆட்சி","Kakam":"உறக்கம்"},{"Kozhi":"உறக்கம்","Valluru":"ஆட்சி","Aandhai":"இறப்பு","Mayil":"உண்ணுதல்","Kakam":"நடத்துதல்"},{"Kozhi":"நடத்துதல்","Valluru":"உண்ணுதல்","Aandhai":"ஆட்சி","Mayil":"உறக்கம்","Kakam":"இறப்பு"},{"Kozhi":"இறப்பு","Valluru":"உறக்கம்","Aandhai":"உண்ணுதல்","Mayil":"நடத்துதல்","Kakam":"ஆட்சி"}]},"Friday":{"day":[{"Kozhi":"இறப்பு","Valluru":"உண்ணுதல்","Aandhai":"உறக்கம்","Mayil":"ஆட்சி","Kakam":"நடத்துதல்"},{"Kozhi":"உறக்கம்","Valluru":"இறப்பு","Aandhai":"ஆட்சி","Mayil":"நடத்துதல்","Kakam":"உண்ணுதல்"},{"Kozhi":"ஆட்சி","Valluru":"உறக்கம்","Aandhai":"நடத்துதல்","Mayil":"உண்ணுதல்","Kakam":"இறப்பு"},{"Kozhi":"நடத்துதல்","Valluru":"ஆட்சி","Aandhai":"உண்ணுதல்","Mayil":"இறப்பு","Kakam":"உறக்கம்"},{"Kozhi":"உண்ணுதல்","Valluru":"நடத்துதல்","Aandhai":"இறப்பு","Mayil":"உறக்கம்","Kakam":"ஆட்சி"}],"night":[{"Kozhi":"உறக்கம்","Valluru":"ஆட்சி","Aandhai":"இறப்பு","Mayil":"உண்ணுதல்","Kakam":"நடத்துதல்"},{"Kozhi":"நடத்துதல்","Valluru":"உண்ணுதல்","Aandhai":"ஆட்சி","Mayil":"உறக்கம்","Kakam":"இறப்பு"},{"Kozhi":"இறப்பு","Valluru":"உறக்கம்","Aandhai":"உண்ணுதல்","Mayil":"நடத்துதல்","Kakam":"ஆட்சி"},{"Kozhi":"ஆட்சி","Valluru":"நடத்துதல்","Aandhai":"உறக்கம்","Mayil":"இறப்பு","Kakam":"உண்ணுதல்"},{"Kozhi":"உண்ணுதல்","Valluru":"இறப்பு","Aandhai":"நடத்துதல்","Mayil":"ஆட்சி","Kakam":"உறக்கம்"}]}},"shukla":{"Sunday":{"day":[{"Valluru":"உண்ணுதல்","Aandhai":"நடத்துதல்","Kakam":"ஆட்சி","Kozhi":"உறக்கம்","Mayil":"இறப்பு"},{"Valluru":"நடத்துதல்","Aandhai":"ஆட்சி","Kakam":"உறக்கம்","Kozhi":"இறப்பு","Mayil":"உண்ணுதல்"},{"Valluru":"ஆட்சி","Aandhai":"உறக்கம்","Kakam":"இறப்பு","Kozhi":"உண்ணுதல்","Mayil":"நடத்துதல்"},{"Valluru":"உறக்கம்","Aandhai":"இறப்பு","Kakam":"உண்ணுதல்","Kozhi":"நடத்துதல்","Mayil":"ஆட்சி"},{"Valluru":"இறப்பு","Aandhai":"உண்ணுதல்","Kakam":"நடத்துதல்","Kozhi":"ஆட்சி","Mayil":"உறக்கம்"}],"night":[{"Valluru":"இறப்பு","Aandhai":"ஆட்சி","Kakam":"உண்ணுதல்","Kozhi":"உறக்கம்","Mayil":"நடத்துதல்"},{"Valluru":"நடத்துதல்","Aandhai":"இறப்பு","Kakam":"ஆட்சி","Kozhi":"உண்ணுதல்","Mayil":"உறக்கம்"},{"Valluru":"உறக்கம்","Aandhai":"நடத்துதல்","Kakam":"இறப்பு","Kozhi":"ஆட்சி","Mayil":"உண்ணுதல்"},{"Valluru":"உண்ணுதல்","Aandhai":"உறக்கம்","Kakam":"நடத்துதல்","Kozhi":"இறப்பு","Mayil":"ஆட்சி"},{"Valluru":"ஆட்சி","Aandhai":"உண்ணுதல்","Kakam":"உறக்கம்","Kozhi":"நடத்துதல்","Mayil":"இறப்பு"}]},"Tuesday":{"day":[{"Valluru":"உண்ணுதல்","Aandhai":"நடத்துதல்","Kakam":"ஆட்சி","Kozhi":"உறக்கம்","Mayil":"இறப்பு"},{"Valluru":"நடத்துதல்","Aandhai":"ஆட்சி","Kakam":"உறக்கம்","Kozhi":"இறப்பு","Mayil":"உண்ணுதல்"},{"Valluru":"ஆட்சி","Aandhai":"உறக்கம்","Kakam":"இறப்பு","Kozhi":"உண்ணுதல்","Mayil":"நடத்துதல்"},{"Valluru":"உறக்கம்","Aandhai":"இறப்பு","Kakam":"உண்ணுதல்","Kozhi":"நடத்துதல்","Mayil":"ஆட்சி"},{"Valluru":"இறப்பு","Aandhai":"உண்ணுதல்","Kakam":"நடத்துதல்","Kozhi":"ஆட்சி","Mayil":"உறக்கம்"}],"night":[{"Valluru":"இறப்பு","Aandhai":"ஆட்சி","Kakam":"உண்ணுதல்","Kozhi":"உறக்கம்","Mayil":"நடத்துதல்"},{"Valluru":"நடத்துதல்","Aandhai":"இறப்பு","Kakam":"ஆட்சி","Kozhi":"உண்ணுதல்","Mayil":"உறக்கம்"},{"Valluru":"உறக்கம்","Aandhai":"நடத்துதல்","Kakam":"இறப்பு","Kozhi":"ஆட்சி","Mayil":"உண்ணுதல்"},{"Valluru":"உண்ணுதல்","Aandhai":"உறக்கம்","Kakam":"நடத்துதல்","Kozhi":"இறப்பு","Mayil":"ஆட்சி"},{"Valluru":"ஆட்சி","Aandhai":"உண்ணுதல்","Kakam":"உறக்கம்","Kozhi":"நடத்துதல்","Mayil":"இறப்பு"}]},"Monday":{"day":[{"Valluru":"இறப்பு","Aandhai":"உண்ணுதல்","Kakam":"நடத்துதல்","Kozhi":"ஆட்சி","Mayil":"உறக்கம்"},{"Valluru":"உண்ணுதல்","Aandhai":"நடத்துதல்","Kakam":"ஆட்சி","Kozhi":"உறக்கம்","Mayil":"இறப்பு"},{"Valluru":"நடத்துதல்","Aandhai":"ஆட்சி","Kakam":"உறக்கம்","Kozhi":"இறப்பு","Mayil":"உண்ணுதல்"},{"Valluru":"ஆட்சி","Aandhai":"உறக்கம்","Kakam":"இறப்பு","Kozhi":"உண்ணுதல்","Mayil":"நடத்துதல்"},{"Valluru":"உறக்கம்","Aandhai":"இறப்பு","Kakam":"உண்ணுதல்","Kozhi":"நடத்துதல்","Mayil":"ஆட்சி"}],"night":[{"Valluru":"நடத்துதல்","Aandhai":"இறப்பு","Kakam":"ஆட்சி","Kozhi":"உண்ணுதல்","Mayil":"உறக்கம்"},{"Valluru":"உறக்கம்","Aandhai":"நடத்துதல்","Kakam":"இறப்பு","Kozhi":"ஆட்சி","Mayil":"உண்ணுதல்"},{"Valluru":"உண்ணுதல்","Aandhai":"உறக்கம்","Kakam":"நடத்துதல்","Kozhi":"இறப்பு","Mayil":"ஆட்சி"},{"Valluru":"ஆட்சி","Aandhai":"உண்ணுதல்","Kakam":"உறக்கம்","Kozhi":"நடத்துதல்","Mayil":"இறப்பு"},{"Valluru":"இறப்பு","Aandhai":"ஆட்சி","Kakam":"உண்ணுதல்","Kozhi":"உறக்கம்","Mayil":"நடத்துதல்"}]},"Wednesday":{"day":[{"Valluru":"இறப்பு","Aandhai":"உண்ணுதல்","Kakam":"நடத்துதல்","Kozhi":"ஆட்சி","Mayil":"உறக்கம்"},{"Valluru":"உண்ணுதல்","Aandhai":"நடத்துதல்","Kakam":"ஆட்சி","Kozhi":"உறக்கம்","Mayil":"இறப்பு"},{"Valluru":"நடத்துதல்","Aandhai":"ஆட்சி","Kakam":"உறக்கம்","Kozhi":"இறப்பு","Mayil":"உண்ணுதல்"},{"Valluru":"ஆட்சி","Aandhai":"உறக்கம்","Kakam":"இறப்பு","Kozhi":"உண்ணுதல்","Mayil":"நடத்துதல்"},{"Valluru":"உறக்கம்","Aandhai":"இறப்பு","Kakam":"உண்ணுதல்","Kozhi":"நடத்துதல்","Mayil":"ஆட்சி"}],"night":[{"Valluru":"நடத்துதல்","Aandhai":"இறப்பு","Kakam":"ஆட்சி","Kozhi":"உண்ணுதல்","Mayil":"உறக்கம்"},{"Valluru":"உறக்கம்","Aandhai":"நடத்துதல்","Kakam":"இறப்பு","Kozhi":"ஆட்சி","Mayil":"உண்ணுதல்"},{"Valluru":"உண்ணுதல்","Aandhai":"உறக்கம்","Kakam":"நடத்துதல்","Kozhi":"இறப்பு","Mayil":"ஆட்சி"},{"Valluru":"ஆட்சி","Aandhai":"உண்ணுதல்","Kakam":"உறக்கம்","Kozhi":"நடத்துதல்","Mayil":"இறப்பு"},{"Valluru":"இறப்பு","Aandhai":"ஆட்சி","Kakam":"உண்ணுதல்","Kozhi":"உறக்கம்","Mayil":"நடத்துதல்"}]},"Thursday":{"day":[{"Valluru":"உறக்கம்","Aandhai":"இறப்பு","Kakam":"உண்ணுதல்","Kozhi":"நடத்துதல்","Mayil":"ஆட்சி"},{"Valluru":"இறப்பு","Aandhai":"உண்ணுதல்","Kakam":"நடத்துதல்","Kozhi":"ஆட்சி","Mayil":"உறக்கம்"},{"Valluru":"உண்ணுதல்","Aandhai":"நடத்துதல்","Kakam":"ஆட்சி","Kozhi":"உறக்கம்","Mayil":"இறப்பு"},{"Valluru":"நடத்துதல்","Aandhai":"ஆட்சி","Kakam":"உறக்கம்","Kozhi":"இறப்பு","Mayil":"உண்ணுதல்"},{"Valluru":"ஆட்சி","Aandhai":"உறக்கம்","Kakam":"இறப்பு","Kozhi":"உண்ணுதல்","Mayil":"நடத்துதல்"}],"night":[{"Valluru":"உறக்கம்","Aandhai":"நடத்துதல்","Kakam":"இறப்பு","Kozhi":"ஆட்சி","Mayil":"உண்ணுதல்"},{"Valluru":"உண்ணுதல்","Aandhai":"உறக்கம்","Kakam":"நடத்துதல்","Kozhi":"இறப்பு","Mayil":"ஆட்சி"},{"Valluru":"ஆட்சி","Aandhai":"உண்ணுதல்","Kakam":"உறக்கம்","Kozhi":"நடத்துதல்","Mayil":"இறப்பு"},{"Valluru":"இறப்பு","Aandhai":"ஆட்சி","Kakam":"உண்ணுதல்","Kozhi":"உறக்கம்","Mayil":"நடத்துதல்"},{"Valluru":"நடத்துதல்","Aandhai":"இறப்பு","Kakam":"ஆட்சி","Kozhi":"உண்ணுதல்","Mayil":"உறக்கம்"}]},"Friday":{"day":[{"Valluru":"ஆட்சி","Aandhai":"உறக்கம்","Kakam":"இறப்பு","Kozhi":"உண்ணுதல்","Mayil":"நடத்துதல்"},{"Valluru":"உறக்கம்","Aandhai":"இறப்பு","Kakam":"உண்ணுதல்","Kozhi":"நடத்துதல்","Mayil":"ஆட்சி"},{"Valluru":"இறப்பு","Aandhai":"உண்ணுதல்","Kakam":"நடத்துதல்","Kozhi":"ஆட்சி","Mayil":"உறக்கம்"},{"Valluru":"உண்ணுதல்","Aandhai":"நடத்துதல்","Kakam":"ஆட்சி","Kozhi":"உறக்கம்","Mayil":"இறப்பு"},{"Valluru":"நடத்துதல்","Aandhai":"ஆட்சி","Kakam":"உறக்கம்","Kozhi":"இறப்பு","Mayil":"உண்ணுதல்"}],"night":[{"Valluru":"உண்ணுதல்","Aandhai":"உறக்கம்","Kakam":"நடத்துதல்","Kozhi":"இறப்பு","Mayil":"ஆட்சி"},{"Valluru":"ஆட்சி","Aandhai":"உண்ணுதல்","Kakam":"உறக்கம்","Kozhi":"நடத்துதல்","Mayil":"இறப்பு"},{"Valluru":"இறப்பு","Aandhai":"ஆட்சி","Kakam":"உண்ணுதல்","Kozhi":"உறக்கம்","Mayil":"நடத்துதல்"},{"Valluru":"நடத்துதல்","Aandhai":"இறப்பு","Kakam":"ஆட்சி","Kozhi":"உண்ணுதல்","Mayil":"உறக்கம்"},{"Valluru":"உறக்கம்","Aandhai":"நடத்துதல்","Kakam":"இறப்பு","Kozhi":"ஆட்சி","Mayil":"உண்ணுதல்"}]},"Saturday":{"day":[{"Valluru":"நடத்துதல்","Aandhai":"ஆட்சி","Kakam":"உறக்கம்","Kozhi":"இறப்பு","Mayil":"உண்ணுதல்"},{"Valluru":"ஆட்சி","Aandhai":"உறக்கம்","Kakam":"இறப்பு","Kozhi":"உண்ணுதல்","Mayil":"நடத்துதல்"},{"Valluru":"உறக்கம்","Aandhai":"இறப்பு","Kakam":"உண்ணுதல்","Kozhi":"நடத்துதல்","Mayil":"ஆட்சி"},{"Valluru":"இறப்பு","Aandhai":"உண்ணுதல்","Kakam":"நடத்துதல்","Kozhi":"ஆட்சி","Mayil":"உறக்கம்"},{"Valluru":"உண்ணுதல்","Aandhai":"நடத்துதல்","Kakam":"ஆட்சி","Kozhi":"உறக்கம்","Mayil":"இறப்பு"}],"night":[{"Valluru":"ஆட்சி","Aandhai":"உண்ணுதல்","Kakam":"உறக்கம்","Kozhi":"நடத்துதல்","Mayil":"இறப்பு"},{"Valluru":"இறப்பு","Aandhai":"ஆட்சி","Kakam":"உண்ணுதல்","Kozhi":"உறக்கம்","Mayil":"நடத்துதல்"},{"Valluru":"நடத்துதல்","Aandhai":"இறப்பு","Kakam":"ஆட்சி","Kozhi":"உண்ணுதல்","Mayil":"உறக்கம்"},{"Valluru":"உறக்கம்","Aandhai":"நடத்துதல்","Kakam":"இறப்பு","Kozhi":"ஆட்சி","Mayil":"உண்ணுதல்"},{"Valluru":"உண்ணுதல்","Aandhai":"உறக்கம்","Kakam":"நடத்துதல்","Kozhi":"இறப்பு","Mayil":"ஆட்சி"}]}}}; 

  // Get schedule with authentic sub-periods
  const getSchedule = (birdKey) => {
    const moonPhase = calculateMoonPhase(currentTime);
    const weekday = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][currentTime.getDay()];
    const pakshaKey = moonPhase.isWaxing ? 'shukla' : 'krishna';
    const dayData = panchapakshiData[pakshaKey][weekday];
    
    const schedule = [];
    const baseHour = 6;
    
    // Day yamas
    for (let i = 0; i < 5; i++) {
      const startMin = baseHour * 60 + i * 144;
      const yamaData = dayData.day[i];
      schedule.push({
        yama: i + 1,
        isDay: true,
        start: `${String(Math.floor(startMin/60)).padStart(2,'0')}:${String(startMin%60).padStart(2,'0')}`,
        mainActivity: yamaData[birds[birdKey].key],
        allBirds: yamaData,
        startMin,
        isWaxing: moonPhase.isWaxing
      });
    }
    
    // Night yamas
    for (let i = 0; i < 5; i++) {
      const startMin = (baseHour + 12) * 60 + i * 144;
      const yamaData = dayData.night[i];
      schedule.push({
        yama: i + 1,
        isDay: false,
        start: `${String(Math.floor(startMin/60) % 24).padStart(2,'0')}:${String(startMin%60).padStart(2,'0')}`,
        mainActivity: yamaData[birds[birdKey].key],
        allBirds: yamaData,
        startMin,
        isWaxing: moonPhase.isWaxing
      });
    }
    
    return schedule;
  };

  // Get sub-periods using authentic patterns with correct sub-bird sequence
  const getSubPeriods = (yama, mainBirdKey) => {
    const subPeriods = [];
    const patternKey = yama.isDay 
      ? (yama.isWaxing ? 'dayWaxing' : 'dayWaning')
      : (yama.isWaxing ? 'nightWaxing' : 'nightWaning');
    
    const pattern = subPeriodPatterns[patternKey];
    let cumulativeMin = yama.startMin;
    
    // Bird order array for index mapping
    const birdOrder = ['vulture', 'owl', 'crow', 'cock', 'peacock'];
    const mainBirdIndex = birdOrder.indexOf(mainBirdKey);
    
    // Generate sub-bird sequence using +3 pattern with wrapping
    // Vulture(1): 1-1, 1-4, 1-2, 1-5, 1-3 (positions: 1→4→2→5→3)
    // Owl(2): 2-2, 2-5, 2-3, 2-1, 2-4 (positions: 2→5→3→1→4)
    // Pattern: Start with self, then add +3 each time (mod 5)
    const subBirdSequence = [];
    for (let i = 0; i < 5; i++) {
      let index = (mainBirdIndex + (i * 3)) % 5;
      subBirdSequence.push(birdOrder[index]);
    }
    
    // Map activities to sub-birds - CORRECTED: Get each bird's actual activity from JSON
    pattern.forEach((item, idx) => {
      const duration = item.duration;
      const endMin = cumulativeMin + duration;
      const subBirdKey = subBirdSequence[idx];
      
      // ✅ CRITICAL FIX: Get the sub-bird's ACTUAL activity from the yama JSON data
      const subBirdJsonKey = birds[subBirdKey].key; // e.g., 'Valluru', 'Mayil', 'Kozhi', etc.
      const subActivity = yama.allBirds[subBirdJsonKey]; // Get THAT bird's activity for this yama
      
      const relationship = getBirdRelationship(mainBirdKey, subBirdKey);
      const mainPower = activities[yama.mainActivity].power;
      const subPower = activities[subActivity].power;
      const quality = calculateQuality(mainPower, subPower, relationship);
      
      subPeriods.push({
        mainBird: mainBirdKey,
        mainActivity: yama.mainActivity,
        subBird: subBirdKey,
        subActivity: subActivity,
        start: `${String(Math.floor(cumulativeMin/60) % 24).padStart(2,'0')}:${String(cumulativeMin%60).padStart(2,'0')}`,
        end: `${String(Math.floor(endMin/60) % 24).padStart(2,'0')}:${String(endMin%60).padStart(2,'0')}`,
        duration,
        relationship,
        quality,
        mainPower,
        subPower
      });
      
      cumulativeMin = endMin;
    });
    
    return subPeriods;
  };

  // Relationship badge component
  const RelationshipBadge = ({ relationship, label }) => {
    const badges = {
      same: { icon: '⭐', color: 'bg-purple-100 text-purple-800 border-purple-300' },
      friend: { icon: '💚', color: 'bg-green-100 text-green-800 border-green-300' },
      enemy: { icon: '⚠️', color: 'bg-red-100 text-red-800 border-red-300' },
      neutral: { icon: '➖', color: 'bg-gray-100 text-gray-800 border-gray-300' }
    };
    
    const badge = badges[relationship];
    return (
      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold border ${badge.color}`}>
        {badge.icon} {label}
      </span>
    );
  };

  const toggleJama = (jamaKey) => {
    setExpandedJamas(prev => ({
      ...prev,
      [jamaKey]: !prev[jamaKey]
    }));
  };

  useEffect(() => {
    const interval = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(interval);
  }, []);

  const moonPhase = calculateMoonPhase(currentTime);
  const birthBird = getNakshtraBird(selectedNakshatra, selectedBirthPaksha === 'waxing');

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-purple-50 p-2 sm:p-4">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg p-4 sm:p-6 mb-4 shadow-lg">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-3">
            <div className="flex items-center gap-3">
              <Bird className="w-6 h-6 sm:w-8 sm:h-8" />
              <div>
                <h1 className="text-xl sm:text-3xl font-bold">{text.title}</h1>
                <p className="text-xs sm:text-sm opacity-90">{text.tagline}</p>
              </div>
            </div>
            <button
              aria-label={text.toggleAria}
              onClick={toggleLanguage}
              className="self-start rounded-full bg-white/20 hover:bg-white/30 text-xs sm:text-sm font-semibold px-4 py-2 transition"
            >
              {text.toggleLabel}
            </button>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs sm:text-sm">
            <div>
              <p className="opacity-75">{text.date}</p>
              <p className="font-bold">{currentTime.toLocaleDateString()}</p>
            </div>
            <div>
              <p className="opacity-75">{text.day}</p>
              <p className="font-bold">{formatDayName(currentTime)}</p>
            </div>
            <div>
              <p className="opacity-75">{text.paksha}</p>
              <p className="font-bold text-xs">{pakshaLabel(moonPhase.isWaxing)}</p>
            </div>
            <div>
              <p className="opacity-75">{text.tithi}</p>
              <p className="font-bold">{moonPhase.tithi}</p>
            </div>
          </div>
        </div>

        {/* Input Section */}
        <div className="bg-white rounded-lg p-4 mb-4 shadow">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">{text.birthNakshatra}</label>
              <select
                value={selectedNakshatra}
                onChange={(e) => setSelectedNakshatra(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg text-sm"
              >
                {nakshatras.map(n => <option key={n} value={n}>{formatNakshatraName(n)}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">{text.birthPaksha}</label>
              <select
                value={selectedBirthPaksha}
                onChange={(e) => setSelectedBirthPaksha(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg text-sm"
              >
                <option value="waxing">{pakshaOptionLabels.waxing}</option>
                <option value="waning">{pakshaOptionLabels.waning}</option>
              </select>
            </div>
          </div>
          <div className="mt-4 p-3 bg-blue-50 rounded-lg">
            <p className="text-sm font-semibold">
              {text.birthBird}: {birds[birthBird].icon}{' '}
              {formatBirdName(birthBird)}
            </p>
            <div className="mt-2 text-xs flex flex-wrap gap-2">
              <span><strong>{text.friends}:</strong> {birdRelationships[birthBird].friends.map(f => birds[f].icon).join(' ')}</span>
              <span>|</span>
              <span><strong>{text.enemies}:</strong> {birdRelationships[birthBird].enemies.length > 0 ? birdRelationships[birthBird].enemies.map(e => birds[e].icon).join(' ') : '—'}</span>
            </div>
          </div>
        </div>

        {/* Info Box */}
        <div className="bg-amber-50 border-l-4 border-amber-500 p-4 mb-4 rounded-lg">
          <div className="flex items-start gap-2">
            <Info className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-amber-800">
              <strong>{text.infoTitle}:</strong> {text.infoDescription}
            </div>
          </div>
        </div>

        {/* Bird Tabs */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="flex overflow-x-auto">
            {Object.keys(birds).map(birdKey => (
              <button
                key={birdKey}
                onClick={() => setActiveTab(birdKey)}
                className={`flex-1 min-w-[80px] px-3 py-3 text-center border-b-4 transition-colors ${
                  activeTab === birdKey
                    ? `${birds[birdKey].color} text-white border-yellow-400`
                    : 'bg-gray-100 text-gray-600 border-gray-300 hover:bg-gray-200'
                }`}
              >
                <div className="text-2xl mb-1">{birds[birdKey].icon}</div>
                <div className="text-xs font-bold">{formatBirdName(birdKey)}</div>
                {birthBird === birdKey && <Star className="w-3 h-3 mx-auto mt-1 text-yellow-300" />}
              </button>
            ))}
          </div>

          {/* Schedule Content */}
          <div className="p-4">
            {Object.keys(birds).map(birdKey => (
              <div key={birdKey} className={activeTab === birdKey ? 'block' : 'hidden'}>
                <div className="mb-4">
                  <h2 className="text-lg sm:text-xl font-bold flex items-center gap-2">
                    <span className="text-3xl">{birds[birdKey].icon}</span>
                    <span>{formatBirdName(birdKey)}</span>
                  </h2>
                  {birthBird === birdKey && (
                    <div className="mt-2 p-2 bg-yellow-100 rounded text-sm flex items-center gap-2">
                      <Star className="w-4 h-4 text-yellow-600" />
                      <span className="font-semibold text-yellow-800">{text.birthBirdNote}</span>
                    </div>
                  )}
                </div>

                {/* Day Schedule */}
                <div className="mb-6">
                  <h3 className="text-base sm:text-lg font-bold mb-3 flex items-center gap-2 text-orange-600">
                    <Sun className="w-5 h-5" />
                    {text.daySchedule}
                  </h3>
                  {getSchedule(birdKey).filter(period => period.isDay).map(jama => {
                    const jamaKey = `${birdKey}-day-${jama.yama}`;
                    const isExpanded = expandedJamas[jamaKey];
                    const subPeriods = getSubPeriods(jama, birdKey);
                    
                    return (
                      <div key={jamaKey} className="mb-4 border rounded-lg overflow-hidden shadow-md">
                        <button
                          onClick={() => toggleJama(jamaKey)}
                          className={`w-full ${birds[birdKey].color} text-white p-3 flex flex-col gap-3 text-left sm:flex-row sm:items-center sm:justify-between hover:opacity-90 transition-opacity`}
                        >
                          <div className="flex flex-wrap items-center gap-3">
                            <span className="font-bold">{text.jamaLabel} {jama.yama}</span>
                            <span className="text-sm opacity-90">{jama.start} - 144 min</span>
                            <div className={`${activities[jama.mainActivity].color} px-3 py-1 rounded-full text-xs font-bold`}>
                              {formatActivityName(jama.mainActivity)} ({activities[jama.mainActivity].power}%)
                            </div>
                          </div>
                          {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                        </button>
                        
                        {isExpanded && (
                          <div className="p-4 bg-gray-50">
                            <div className="mb-2 text-xs text-gray-600 font-semibold">
                              {text.authenticSubPeriods} ({pakshaLabel(jama.isWaxing)}):
                            </div>
                            <div className="space-y-3">
                              {subPeriods.map((sub, idx) => (
                                <div key={idx} className={`${sub.quality.bgColor} p-3 rounded-lg border-l-4 shadow-sm`} style={{ borderColor: activities[sub.subActivity].hex }}>
                                  <div className="flex justify-between items-start gap-3">
                                    <div className="flex-1">
                                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                                        <span className="text-2xl">{birds[sub.mainBird].icon}</span>
                                        <span className="text-gray-400">→</span>
                                        <span className="text-2xl">{birds[sub.subBird].icon}</span>
                                        <span className="font-semibold text-sm">{formatBirdName(sub.subBird)}</span>
                                        <RelationshipBadge
                                          relationship={sub.relationship}
                                          label={relationshipLabels[language][sub.relationship]}
                                        />
                                      </div>
                                      <div className="text-xs space-y-1">
                                        <div className="flex gap-4">
                                          <span>{text.mainLabel}: {formatActivityName(sub.mainActivity)} ({sub.mainPower}%)</span>
                                          <span>{text.subLabel}: {formatActivityName(sub.subActivity)} ({sub.subPower}%)</span>
                                        </div>
                                        <div className={`font-bold flex items-center gap-1 ${sub.quality.color}`}>
                                          <span>{text.qualityLabel}: {formatQuality(sub.quality.rating)}</span>
                                          {renderStars(sub.quality.stars)}
                                        </div>
                                      </div>
                                    </div>
                                    <div className="text-right">
                                      <div className="font-mono font-bold text-sm whitespace-nowrap">{sub.start} - {sub.end}</div>
                                      <div className="text-xs text-gray-500 mt-1">{sub.duration} {text.minutesSuffix}</div>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Night Schedule */}
                <div>
                  <h3 className="text-base sm:text-lg font-bold mb-3 flex items-center gap-2 text-blue-600">
                    <Moon className="w-5 h-5" />
                    {text.nightSchedule}
                  </h3>
                  {getSchedule(birdKey).filter(period => !period.isDay).map(jama => {
                    const jamaKey = `${birdKey}-night-${jama.yama}`;
                    const isExpanded = expandedJamas[jamaKey];
                    const subPeriods = getSubPeriods(jama, birdKey);
                    
                    return (
                      <div key={jamaKey} className="mb-4 border rounded-lg overflow-hidden shadow-md">
                        <button
                          onClick={() => toggleJama(jamaKey)}
                          className={`w-full ${birds[birdKey].color} text-white p-3 flex flex-col gap-3 text-left sm:flex-row sm:items-center sm:justify-between hover:opacity-90 transition-opacity`}
                        >
                          <div className="flex flex-wrap items-center gap-3">
                            <span className="font-bold">{text.jamaLabel} {jama.yama}</span>
                            <span className="text-sm opacity-90">{jama.start} - 144 min</span>
                            <div className={`${activities[jama.mainActivity].color} px-3 py-1 rounded-full text-xs font-bold`}>
                              {formatActivityName(jama.mainActivity)} ({activities[jama.mainActivity].power}%)
                            </div>
                          </div>
                          {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                        </button>
                        
                        {isExpanded && (
                          <div className="p-4 bg-gray-50">
                            <div className="mb-2 text-xs text-gray-600 font-semibold">
                              {text.authenticSubPeriods} ({pakshaLabel(jama.isWaxing)}):
                            </div>
                            <div className="space-y-3">
                              {subPeriods.map((sub, idx) => (
                                <div key={idx} className={`${sub.quality.bgColor} p-3 rounded-lg border-l-4 shadow-sm`} style={{ borderColor: activities[sub.subActivity].hex }}>
                                  <div className="flex justify-between items-start gap-3">
                                    <div className="flex-1">
                                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                                        <span className="text-2xl">{birds[sub.mainBird].icon}</span>
                                        <span className="text-gray-400">→</span>
                                        <span className="text-2xl">{birds[sub.subBird].icon}</span>
                                        <span className="font-semibold text-sm">{formatBirdName(sub.subBird)}</span>
                                        <RelationshipBadge
                                          relationship={sub.relationship}
                                          label={relationshipLabels[language][sub.relationship]}
                                        />
                                      </div>
                                      <div className="text-xs space-y-1">
                                        <div className="flex gap-4">
                                          <span>{text.mainLabel}: {formatActivityName(sub.mainActivity)} ({sub.mainPower}%)</span>
                                          <span>{text.subLabel}: {formatActivityName(sub.subActivity)} ({sub.subPower}%)</span>
                                        </div>
                                        <div className={`font-bold flex items-center gap-1 ${sub.quality.color}`}>
                                          <span>{text.qualityLabel}: {formatQuality(sub.quality.rating)}</span>
                                          {renderStars(sub.quality.stars)}
                                        </div>
                                      </div>
                                    </div>
                                    <div className="text-right">
                                      <div className="font-mono font-bold text-sm whitespace-nowrap">{sub.start} - {sub.end}</div>
                                      <div className="text-xs text-gray-500 mt-1">{sub.duration} {text.minutesSuffix}</div>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="mt-4 bg-white rounded-lg p-4 shadow space-y-4">
          <div>
            <h3 className="font-bold text-sm mb-3">{text.legendSubBird}</h3>
            <div className="text-xs space-y-2">
              {legendRows.map((row) => (
                <div key={row.key} className="flex items-center gap-2 flex-wrap">
                  <span className="font-semibold min-w-[6rem]">
                    {birds[row.key].icon} {formatBirdName(row.key)}:
                  </span>
                  <span>
                    {row.sequence
                      .map((birdKey, idx) => `${birds[birdKey].icon} ${formatBirdName(birdKey)}`)
                      .join(' → ')}
                  </span>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="font-bold text-sm mb-3">{text.legendActivityPower}</h3>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {Object.entries(activities).map(([key, act]) => (
                <div key={key} className="flex items-center gap-2 text-xs">
                  <div className={`w-4 h-4 ${act.color} rounded`} />
                  <span>{language === 'ta' ? act.tamil : act.name} ({act.power}%)</span>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="font-bold text-sm mb-3">{text.legendQuality}</h3>
            <div className="text-xs space-y-1 text-gray-600">
              <p><strong>Combined Power</strong> = (Main Activity + Sub Activity) ÷ 2</p>
              <p><strong>Relationship:</strong> Self × 1.5 | Friend × 1.2 | Enemy × 0.7</p>
              <p><strong>Weak Main Penalty:</strong> If main ≤ 20%, additional × 0.8</p>
              <p><strong>Rating:</strong> Very Good (70+) | Good (50-69) | Average (30-49) | Bad (15-29) | Very Bad (0-14)</p>
            </div>
          </div>
          
          <div className="p-3 bg-blue-50 rounded text-xs">
            <p><strong>{text.legendHowToHeading}:</strong> {text.howToText}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PanchapakshiApp;
