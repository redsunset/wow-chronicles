// 월드 오브 워크래프트 Retail 13개 직업 및 전문화 허브 데이터
// 공략이 작성되면 해당 전문화 객체에 url: './warrior/arms/' 처럼 경로만 추가하면 자동으로 활성 링크로 전환됩니다.
window.WOW_CLASSES = [
  {
    id: 'warrior',
    icon: 'classicon_warrior',
    nameKo: '전사',
    nameEn: 'Warrior',
    armor: '판금',
    color: '#d6b28d',
    specs: [
      { name: '무기', role: 'melee', roleLabel: '근접 딜러', url: './warrior/#arms' },
      { name: '분노', role: 'melee', roleLabel: '근접 딜러', url: './warrior/#fury' },
      { name: '방어', role: 'tank', roleLabel: '탱커', url: './warrior/#protection' }
    ]
  },
  {
    id: 'paladin',
    icon: 'classicon_paladin',
    nameKo: '성기사',
    nameEn: 'Paladin',
    armor: '판금',
    color: '#f58cba',
    specs: [
      { name: '신성', role: 'healer', roleLabel: '힐러', url: './paladin/#holy' },
      { name: '보호', role: 'tank', roleLabel: '탱커', url: './paladin/#protection' },
      { name: '징벌', role: 'melee', roleLabel: '근접 딜러', url: './paladin/#retribution' }
    ]
  },
  {
    id: 'hunter',
    icon: 'classicon_hunter',
    nameKo: '사냥꾼',
    nameEn: 'Hunter',
    armor: '사슬',
    color: '#abd473',
    specs: [
      { name: '야수', role: 'ranged', roleLabel: '원거리 딜러', url: './hunter/#beast-mastery' },
      { name: '사격', role: 'ranged', roleLabel: '원거리 딜러', url: './hunter/#marksmanship' },
      { name: '생존', role: 'melee', roleLabel: '근접 딜러', url: './hunter/#survival' }
    ]
  },
  {
    id: 'rogue',
    icon: 'classicon_rogue',
    nameKo: '도적',
    nameEn: 'Rogue',
    armor: '가죽',
    color: '#fff569',
    specs: [
      { name: '암살', role: 'melee', roleLabel: '근접 딜러', url: './rogue/#assassination' },
      { name: '무법', role: 'melee', roleLabel: '근접 딜러', url: './rogue/#outlaw' },
      { name: '잠행', role: 'melee', roleLabel: '근접 딜러', url: './rogue/#subtlety' }
    ]
  },
  {
    id: 'priest',
    icon: 'classicon_priest',
    nameKo: '사제',
    nameEn: 'Priest',
    armor: '천',
    color: '#f1f5f9',
    specs: [
      { name: '수양', role: 'healer', roleLabel: '힐러', url: './priest/#discipline' },
      { name: '신성', role: 'healer', roleLabel: '힐러', url: './priest/#holy' },
      { name: '암흑', role: 'ranged', roleLabel: '원거리 딜러', url: './priest/#shadow' }
    ]
  },
  {
    id: 'death-knight',
    icon: 'classicon_deathknight',
    nameKo: '죽음의 기사',
    nameEn: 'Death Knight',
    armor: '판금',
    color: '#f46b82',
    specs: [
      { name: '혈기', role: 'tank', roleLabel: '탱커', url: './death-knight/#blood' },
      { name: '냉기', role: 'melee', roleLabel: '근접 딜러', url: './death-knight/#frost' },
      { name: '부정', role: 'melee', roleLabel: '근접 딜러', url: './death-knight/#unholy' }
    ]
  },
  {
    id: 'shaman',
    icon: 'classicon_shaman',
    nameKo: '주술사',
    nameEn: 'Shaman',
    armor: '사슬',
    color: '#5ca4ff',
    specs: [
      { name: '정기', role: 'ranged', roleLabel: '원거리 딜러', url: './shaman/#elemental' },
      { name: '고양', role: 'melee', roleLabel: '근접 딜러', url: './shaman/#enhancement' },
      { name: '복원', role: 'healer', roleLabel: '힐러', url: './shaman/#restoration' }
    ]
  },
  {
    id: 'mage',
    icon: 'classicon_mage',
    nameKo: '마법사',
    nameEn: 'Mage',
    armor: '천',
    color: '#69ccf0',
    specs: [
      { name: '비전', role: 'ranged', roleLabel: '원거리 딜러', url: './mage/#arcane' },
      { name: '화염', role: 'ranged', roleLabel: '원거리 딜러', url: './mage/#fire' },
      { name: '냉기', role: 'ranged', roleLabel: '원거리 딜러', url: './mage/#frost' }
    ]
  },
  {
    id: 'warlock',
    icon: 'classicon_warlock',
    nameKo: '흑마법사',
    nameEn: 'Warlock',
    armor: '천',
    color: '#b794f4',
    specs: [
      { name: '고통', role: 'ranged', roleLabel: '원거리 딜러', url: './warlock/#affliction' },
      { name: '악마', role: 'ranged', roleLabel: '원거리 딜러', url: './warlock/#demonology' },
      { name: '파괴', role: 'ranged', roleLabel: '원거리 딜러', url: './warlock/#destruction' }
    ]
  },
  {
    id: 'monk',
    icon: 'classicon_monk',
    nameKo: '수도사',
    nameEn: 'Monk',
    armor: '가죽',
    color: '#34eba8',
    specs: [
      { name: '양조', role: 'tank', roleLabel: '탱커', url: './monk/#brewmaster' },
      { name: '운무', role: 'healer', roleLabel: '힐러', url: './monk/#mistweaver' },
      { name: '풍운', role: 'melee', roleLabel: '근접 딜러', url: './monk/#windwalker' }
    ]
  },
  {
    id: 'druid',
    icon: 'classicon_druid',
    nameKo: '드루이드',
    nameEn: 'Druid',
    armor: '가죽',
    color: '#ff944d',
    specs: [
      { name: '조화', role: 'ranged', roleLabel: '원거리 딜러', url: './druid/#balance' },
      { name: '야성', role: 'melee', roleLabel: '근접 딜러', url: './druid/#feral' },
      { name: '수호', role: 'tank', roleLabel: '탱커', url: './druid/#guardian' },
      { name: '회복', role: 'healer', roleLabel: '힐러', url: './druid/#restoration' }
    ]
  },
  {
    id: 'demon-hunter',
    icon: 'classicon_demonhunter',
    nameKo: '악마사냥꾼',
    nameEn: 'Demon Hunter',
    armor: '가죽',
    color: '#d084ff',
    specs: [
      { name: '파멸', role: 'melee', roleLabel: '근접 딜러', url: './demon-hunter/#havoc' },
      { name: '복수', role: 'tank', roleLabel: '탱커', url: './demon-hunter/#vengeance' },
      { name: '포식', role: 'ranged', roleLabel: '중거리 딜러', url: './demon-hunter/#devourer' }
    ]
  },
  {
    id: 'evoker',
    icon: 'classicon_evoker',
    nameKo: '기원사',
    nameEn: 'Evoker',
    armor: '사슬',
    color: '#4fd1a5',
    specs: [
      { name: '황폐', role: 'ranged', roleLabel: '원거리 딜러', url: './evoker/#devastation' },
      { name: '보존', role: 'healer', roleLabel: '힐러', url: './evoker/#preservation' },
      { name: '증강', role: 'ranged', roleLabel: '원거리 딜러', url: './evoker/#augmentation' }
    ]
  }
];
