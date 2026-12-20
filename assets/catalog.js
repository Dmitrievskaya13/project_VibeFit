const moves = [
  {
    "name": "Шаг на месте",
    "image": "assets/images/workout/march.webp",
    "seconds": 45,
    "sets": 1,
    "rest": 15,
    "sides": 1
  },
  {
    "name": "Круги плечами",
    "image": "assets/images/workout/shoulders.webp",
    "seconds": 30,
    "sets": 1,
    "rest": 15,
    "sides": 1
  },
  {
    "name": "Круги руками",
    "image": "assets/images/workout/arm-circles.webp",
    "seconds": 30,
    "sets": 1,
    "rest": 15,
    "sides": 1
  },
  {
    "name": "Приставной шаг",
    "image": "assets/images/workout/side-step.webp",
    "seconds": 45,
    "sets": 2,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Джампинг-джек",
    "image": "assets/images/workout/jumping-jack.webp",
    "seconds": 30,
    "sets": 2,
    "rest": 25,
    "sides": 1
  },
  {
    "name": "Приседания",
    "image": "assets/images/workout/squat.webp",
    "seconds": 40,
    "sets": 2,
    "rest": 30,
    "sides": 1
  },
  {
    "name": "Вставание со стула",
    "image": "assets/images/workout/chair-squat.webp",
    "seconds": 40,
    "sets": 2,
    "rest": 30,
    "sides": 1
  },
  {
    "name": "Подъёмы на носки",
    "image": "assets/images/workout/heel-raise.webp",
    "seconds": 35,
    "sets": 2,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Отжимания от стены",
    "image": "assets/images/workout/wall-push.webp",
    "seconds": 40,
    "sets": 2,
    "rest": 30,
    "sides": 1
  },
  {
    "name": "Отжимания с колен",
    "image": "assets/images/workout/knee-push.webp",
    "seconds": 40,
    "sets": 2,
    "rest": 35,
    "sides": 1
  },
  {
    "name": "Тяга резинки к поясу",
    "image": "assets/images/workout/band-row.webp",
    "seconds": 40,
    "sets": 2,
    "rest": 30,
    "sides": 1
  },
  {
    "name": "Ягодичный мост",
    "image": "assets/images/workout/bridge.webp",
    "seconds": 40,
    "sets": 2,
    "rest": 30,
    "sides": 1
  },
  {
    "name": "Поочерёдное опускание руки и ноги",
    "image": "assets/images/workout/dead-bug.webp",
    "seconds": 35,
    "sets": 2,
    "rest": 25,
    "sides": 1
  },
  {
    "name": "Вытяжение руки и ноги на четвереньках",
    "image": "assets/images/workout/bird-dog.webp",
    "seconds": 35,
    "sets": 2,
    "rest": 25,
    "sides": 1
  },
  {
    "name": "Подъём коленей стоя",
    "image": "assets/images/workout/standing-knee.webp",
    "seconds": 35,
    "sets": 2,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Планка на предплечьях",
    "image": "assets/images/workout/plank.webp",
    "seconds": 20,
    "sets": 2,
    "rest": 30,
    "sides": 1
  },
  {
    "name": "Раскрытие плеч стоя",
    "image": "assets/images/workout/chest-open.webp",
    "seconds": 30,
    "sets": 1,
    "rest": 10,
    "sides": 1
  },
  {
    "name": "Растяжка икроножных мышц",
    "image": "assets/images/workout/calf-stretch.webp",
    "seconds": 20,
    "sets": 1,
    "rest": 10,
    "sides": 2
  },
  {
    "name": "Поза ребёнка",
    "image": "assets/images/workout/child.webp",
    "seconds": 30,
    "sets": 1,
    "rest": 10,
    "sides": 1
  },
  {
    "name": "Спокойное дыхание стоя",
    "image": "assets/images/workout/breathing.webp",
    "seconds": 30,
    "sets": 1,
    "rest": 10,
    "sides": 1
  },
  {
    "name": "Повороты головы",
    "image": "assets/images/workout/neck-turn.webp",
    "seconds": 30,
    "sets": 1,
    "rest": 20,
    "sides": 2
  },
  {
    "name": "Наклоны головой",
    "image": "assets/images/workout/neck-tilt.webp",
    "seconds": 30,
    "sets": 1,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Вращения локтями",
    "image": "assets/images/workout/elbow-circles.webp",
    "seconds": 30,
    "sets": 1,
    "rest": 20,
    "sides": 2
  },
  {
    "name": "Разминка коленей",
    "image": "assets/images/workout/knee-warmup.webp",
    "seconds": 40,
    "sets": 1,
    "rest": 20,
    "sides": 2
  },
  {
    "name": "Разминка тазобедренных суставов",
    "image": "assets/images/workout/hip-circles.webp",
    "seconds": 40,
    "sets": 1,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Наклоны к ногам",
    "image": "assets/images/workout/forward-fold.webp",
    "seconds": 20,
    "sets": 3,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Выпады назад",
    "image": "assets/images/workout/reverse-lunge.webp",
    "seconds": 45,
    "sets": 3,
    "rest": 20,
    "sides": 2
  },
  {
    "name": "Берпи без прыжка",
    "image": "assets/images/workout/burpee.webp",
    "seconds": 45,
    "sets": 3,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Разминка: наклоны корпуса",
    "image": "assets/images/workout/standing-side-bend.webp",
    "seconds": 30,
    "sets": 1,
    "rest": 20,
    "sides": 2
  },
  {
    "name": "Разминка: повороты корпуса",
    "image": "assets/images/workout/torso-rotation.webp",
    "seconds": 30,
    "sets": 1,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Скручивания",
    "image": "assets/images/workout/crunch.webp",
    "seconds": 30,
    "sets": 3,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Обратные скручивания",
    "image": "assets/images/workout/reverse-crunch.webp",
    "seconds": 30,
    "sets": 2,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Боковая планка (левая)",
    "image": "assets/images/workout/full-side-plank.webp",
    "seconds": 30,
    "sets": 1,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Велосипед",
    "image": "assets/images/workout/bicycle-crunch.webp",
    "seconds": 30,
    "sets": 1,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Русский твист",
    "image": "assets/images/workout/russian-twist.webp",
    "seconds": 30,
    "sets": 1,
    "rest": 20,
    "sides": 2
  },
  {
    "name": "Подъёмы ног лёжа",
    "image": "assets/images/workout/lying-leg-raise.webp",
    "seconds": 30,
    "sets": 2,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Ножницы",
    "image": "assets/images/workout/scissor-kicks.webp",
    "seconds": 30,
    "sets": 1,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Растяжка пресса",
    "image": "assets/images/workout/cobra-stretch.webp",
    "seconds": 30,
    "sets": 1,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Отжимания от пола",
    "image": "assets/images/workout/full-pushup.webp",
    "seconds": 40,
    "sets": 3,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Обратные отжимания от стула",
    "image": "assets/images/workout/chair-dip.webp",
    "seconds": 40,
    "sets": 3,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Планка на прямых руках",
    "image": "assets/images/workout/high-plank.webp",
    "seconds": 40,
    "sets": 1,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Лодочка",
    "image": "assets/images/workout/superman.webp",
    "seconds": 20,
    "sets": 3,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Разведение рук с резинкой",
    "image": "assets/images/workout/band-pull-apart.webp",
    "seconds": 40,
    "sets": 3,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Разгибания рук с резинкой (трицепс)",
    "image": "assets/images/workout/band-triceps.webp",
    "seconds": 40,
    "sets": 3,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Сгибания рук с резинкой (бицепс)",
    "image": "assets/images/workout/band-biceps.webp",
    "seconds": 40,
    "sets": 3,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Подъёмы рук в стороны с резинкой",
    "image": "assets/images/workout/band-lateral-raise.webp",
    "seconds": 40,
    "sets": 3,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Растяжка плеча",
    "image": "assets/images/workout/cross-body-shoulder.webp",
    "seconds": 20,
    "sets": 1,
    "rest": 20,
    "sides": 2
  },
  {
    "name": "Растяжка трицепса",
    "image": "assets/images/workout/triceps-stretch.webp",
    "seconds": 20,
    "sets": 1,
    "rest": 20,
    "sides": 2
  },
  {
    "name": "Растяжка запястий",
    "image": "assets/images/workout/wrist-stretch.webp",
    "seconds": 20,
    "sets": 1,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Растяжка квадрицепса",
    "image": "assets/images/workout/quadriceps-stretch.webp",
    "seconds": 20,
    "sets": 1,
    "rest": 20,
    "sides": 2
  },
  {
    "name": "Растяжка задней поверхности бедра",
    "image": "assets/images/workout/hamstring-stretch.webp",
    "seconds": 40,
    "sets": 1,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Бабочка",
    "image": "assets/images/workout/butterfly-stretch.webp",
    "seconds": 40,
    "sets": 1,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Выпад с растяжкой",
    "image": "assets/images/workout/hip-flexor-stretch.webp",
    "seconds": 20,
    "sets": 1,
    "rest": 20,
    "sides": 2
  },
  {
    "name": "Скрутка сидя",
    "image": "assets/images/workout/seated-twist.webp",
    "seconds": 20,
    "sets": 1,
    "rest": 20,
    "sides": 2
  },
  {
    "name": "Поза кошки-коровы",
    "image": "assets/images/workout/cat-cow.webp",
    "seconds": 40,
    "sets": 1,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Растяжка спины лёжа",
    "image": "assets/images/workout/supine-twist.webp",
    "seconds": 20,
    "sets": 1,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Боковые выпады",
    "image": "assets/images/workout/side-lunge.webp",
    "seconds": 30,
    "sets": 2,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Приседания сумо",
    "image": "assets/images/workout/sumo-squat.webp",
    "seconds": 30,
    "sets": 2,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Стульчик у стены",
    "image": "assets/images/workout/wall-sit.webp",
    "seconds": 30,
    "sets": 2,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Отведение ноги в сторону",
    "image": "assets/images/workout/standing-leg-side.webp",
    "seconds": 30,
    "sets": 2,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Отведение ноги назад",
    "image": "assets/images/workout/standing-leg-back.webp",
    "seconds": 30,
    "sets": 2,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Ракушка лёжа на боку",
    "image": "assets/images/workout/clamshell.webp",
    "seconds": 30,
    "sets": 2,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Подъём ноги лёжа на боку",
    "image": "assets/images/workout/side-leg-raise.webp",
    "seconds": 30,
    "sets": 2,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Подъём согнутой ноги",
    "image": "assets/images/workout/donkey-kick.webp",
    "seconds": 30,
    "sets": 2,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Отведение ноги на четвереньках",
    "image": "assets/images/workout/fire-hydrant.webp",
    "seconds": 30,
    "sets": 2,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Боковая планка с колен",
    "image": "assets/images/workout/side-plank-knees.webp",
    "seconds": 30,
    "sets": 2,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Медленный скалолаз",
    "image": "assets/images/workout/slow-climber.webp",
    "seconds": 30,
    "sets": 2,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Касание пяткой пола",
    "image": "assets/images/workout/heel-taps.webp",
    "seconds": 30,
    "sets": 2,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Колено к груди лёжа",
    "image": "assets/images/workout/knee-to-chest.webp",
    "seconds": 30,
    "sets": 2,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Наклоны таза лёжа",
    "image": "assets/images/workout/pelvic-tilt.webp",
    "seconds": 30,
    "sets": 2,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Повороты грудного отдела",
    "image": "assets/images/workout/thoracic-rotation.webp",
    "seconds": 30,
    "sets": 2,
    "rest": 20,
    "sides": 1
  }
];
const programs = [
  {
    "name": "Утренняя зарядка",
    "goal": "Всё тело",
    "xp": 35,
    "items": [
      {
        "name": "Повороты головы",
        "image": "assets/images/workout/neck-turn.webp",
        "seconds": 30,
        "sets": 1,
        "rest": 20,
        "sides": 2
      },
      {
        "name": "Наклоны головой",
        "image": "assets/images/workout/neck-tilt.webp",
        "seconds": 30,
        "sets": 1,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Вращения плечами",
        "image": "assets/images/workout/shoulders.webp",
        "seconds": 30,
        "sets": 1,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Вращения локтями",
        "image": "assets/images/workout/elbow-circles.webp",
        "seconds": 30,
        "sets": 1,
        "rest": 20,
        "sides": 2
      },
      {
        "name": "Разминка коленей",
        "image": "assets/images/workout/knee-warmup.webp",
        "seconds": 40,
        "sets": 1,
        "rest": 20,
        "sides": 2
      },
      {
        "name": "Разминка тазобедренных суставов",
        "image": "assets/images/workout/hip-circles.webp",
        "seconds": 40,
        "sets": 1,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Наклоны к ногам",
        "image": "assets/images/workout/forward-fold.webp",
        "seconds": 20,
        "sets": 3,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Выпады назад",
        "image": "assets/images/workout/reverse-lunge.webp",
        "seconds": 45,
        "sets": 3,
        "rest": 20,
        "sides": 2
      },
      {
        "name": "Берпи без прыжка",
        "image": "assets/images/workout/burpee.webp",
        "seconds": 45,
        "sets": 3,
        "rest": 20,
        "sides": 1
      }
    ]
  },
  {
    "name": "Стальной кор",
    "goal": "Кор",
    "xp": 50,
    "items": [
      {
        "name": "Разминка: наклоны корпуса",
        "image": "assets/images/workout/standing-side-bend.webp",
        "seconds": 30,
        "sets": 1,
        "rest": 20,
        "sides": 2
      },
      {
        "name": "Разминка: повороты корпуса",
        "image": "assets/images/workout/torso-rotation.webp",
        "seconds": 30,
        "sets": 1,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Разминка: подъёмы таза",
        "image": "assets/images/workout/bridge.webp",
        "seconds": 30,
        "sets": 1,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Скручивания",
        "image": "assets/images/workout/crunch.webp",
        "seconds": 30,
        "sets": 3,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Обратные скручивания",
        "image": "assets/images/workout/reverse-crunch.webp",
        "seconds": 30,
        "sets": 2,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Планка",
        "image": "assets/images/workout/plank.webp",
        "seconds": 30,
        "sets": 1,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Боковая планка (левая)",
        "image": "assets/images/workout/full-side-plank.webp",
        "seconds": 30,
        "sets": 1,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Боковая планка (правая)",
        "image": "assets/images/workout/full-side-plank.webp",
        "seconds": 30,
        "sets": 1,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Велосипед",
        "image": "assets/images/workout/bicycle-crunch.webp",
        "seconds": 30,
        "sets": 1,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Русский твист",
        "image": "assets/images/workout/russian-twist.webp",
        "seconds": 30,
        "sets": 1,
        "rest": 20,
        "sides": 2
      },
      {
        "name": "Подъёмы ног лёжа",
        "image": "assets/images/workout/lying-leg-raise.webp",
        "seconds": 30,
        "sets": 2,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Ножницы",
        "image": "assets/images/workout/scissor-kicks.webp",
        "seconds": 30,
        "sets": 1,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Растяжка пресса",
        "image": "assets/images/workout/cobra-stretch.webp",
        "seconds": 30,
        "sets": 1,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Поза ребёнка",
        "image": "assets/images/workout/child.webp",
        "seconds": 30,
        "sets": 1,
        "rest": 20,
        "sides": 1
      }
    ]
  },
  {
    "name": "Верх тела",
    "goal": "Верх тела",
    "xp": 50,
    "items": [
      {
        "name": "Разминка: круги руками",
        "image": "assets/images/workout/arm-circles.webp",
        "seconds": 30,
        "sets": 1,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Разминка: вращения плечами",
        "image": "assets/images/workout/shoulders.webp",
        "seconds": 30,
        "sets": 1,
        "rest": 20,
        "sides": 2
      },
      {
        "name": "Разминка: вращения локтями",
        "image": "assets/images/workout/elbow-circles.webp",
        "seconds": 30,
        "sets": 1,
        "rest": 20,
        "sides": 2
      },
      {
        "name": "Разминка: наклоны корпуса",
        "image": "assets/images/workout/standing-side-bend.webp",
        "seconds": 30,
        "sets": 1,
        "rest": 20,
        "sides": 2
      },
      {
        "name": "Отжимания от пола",
        "image": "assets/images/workout/full-pushup.webp",
        "seconds": 40,
        "sets": 3,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Обратные отжимания от стула",
        "image": "assets/images/workout/chair-dip.webp",
        "seconds": 40,
        "sets": 3,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Планка на прямых руках",
        "image": "assets/images/workout/high-plank.webp",
        "seconds": 40,
        "sets": 1,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Лодочка",
        "image": "assets/images/workout/superman.webp",
        "seconds": 20,
        "sets": 3,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Тяга резинки к поясу",
        "image": "assets/images/workout/band-row.webp",
        "seconds": 40,
        "sets": 3,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Разведение рук с резинкой",
        "image": "assets/images/workout/band-pull-apart.webp",
        "seconds": 40,
        "sets": 3,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Разгибания рук с резинкой (трицепс)",
        "image": "assets/images/workout/band-triceps.webp",
        "seconds": 40,
        "sets": 3,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Сгибания рук с резинкой (бицепс)",
        "image": "assets/images/workout/band-biceps.webp",
        "seconds": 40,
        "sets": 3,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Подъёмы рук в стороны с резинкой",
        "image": "assets/images/workout/band-lateral-raise.webp",
        "seconds": 40,
        "sets": 3,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Растяжка плеча",
        "image": "assets/images/workout/cross-body-shoulder.webp",
        "seconds": 20,
        "sets": 1,
        "rest": 20,
        "sides": 2
      },
      {
        "name": "Растяжка трицепса",
        "image": "assets/images/workout/triceps-stretch.webp",
        "seconds": 20,
        "sets": 1,
        "rest": 20,
        "sides": 2
      }
    ]
  },
  {
    "name": "Растяжка",
    "goal": "Подвижность",
    "xp": 30,
    "items": [
      {
        "name": "Разминка: круги руками",
        "image": "assets/images/workout/arm-circles.webp",
        "seconds": 30,
        "sets": 1,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Разминка: вращения плечами",
        "image": "assets/images/workout/shoulders.webp",
        "seconds": 30,
        "sets": 1,
        "rest": 20,
        "sides": 2
      },
      {
        "name": "Разминка: наклоны корпуса",
        "image": "assets/images/workout/standing-side-bend.webp",
        "seconds": 30,
        "sets": 1,
        "rest": 20,
        "sides": 2
      },
      {
        "name": "Разминка: вращения тазом",
        "image": "assets/images/workout/hip-circles.webp",
        "seconds": 30,
        "sets": 1,
        "rest": 20,
        "sides": 2
      },
      {
        "name": "Разминка: разогрев коленей",
        "image": "assets/images/workout/knee-warmup.webp",
        "seconds": 30,
        "sets": 1,
        "rest": 20,
        "sides": 2
      },
      {
        "name": "Растяжка плеча",
        "image": "assets/images/workout/cross-body-shoulder.webp",
        "seconds": 20,
        "sets": 1,
        "rest": 20,
        "sides": 2
      },
      {
        "name": "Растяжка трицепса",
        "image": "assets/images/workout/triceps-stretch.webp",
        "seconds": 20,
        "sets": 1,
        "rest": 20,
        "sides": 2
      },
      {
        "name": "Растяжка запястий",
        "image": "assets/images/workout/wrist-stretch.webp",
        "seconds": 20,
        "sets": 1,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Наклон к прямым ногам",
        "image": "assets/images/workout/forward-fold.webp",
        "seconds": 40,
        "sets": 1,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Растяжка квадрицепса",
        "image": "assets/images/workout/quadriceps-stretch.webp",
        "seconds": 20,
        "sets": 1,
        "rest": 20,
        "sides": 2
      },
      {
        "name": "Растяжка задней поверхности бедра",
        "image": "assets/images/workout/hamstring-stretch.webp",
        "seconds": 40,
        "sets": 1,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Бабочка",
        "image": "assets/images/workout/butterfly-stretch.webp",
        "seconds": 40,
        "sets": 1,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Выпад с растяжкой",
        "image": "assets/images/workout/hip-flexor-stretch.webp",
        "seconds": 20,
        "sets": 1,
        "rest": 20,
        "sides": 2
      },
      {
        "name": "Боковой наклон",
        "image": "assets/images/workout/standing-side-bend.webp",
        "seconds": 20,
        "sets": 1,
        "rest": 20,
        "sides": 2
      },
      {
        "name": "Скрутка сидя",
        "image": "assets/images/workout/seated-twist.webp",
        "seconds": 20,
        "sets": 1,
        "rest": 20,
        "sides": 2
      },
      {
        "name": "Поза кошки-коровы",
        "image": "assets/images/workout/cat-cow.webp",
        "seconds": 40,
        "sets": 1,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Поза ребёнка",
        "image": "assets/images/workout/child.webp",
        "seconds": 45,
        "sets": 1,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Растяжка спины лёжа",
        "image": "assets/images/workout/supine-twist.webp",
        "seconds": 20,
        "sets": 1,
        "rest": 20,
        "sides": 1
      }
    ]
  },
  {
    "name": "Уверенная опора",
    "goal": "Ноги",
    "xp": 45,
    "items": [
      {
        "name": "Шаг на месте",
        "image": "assets/images/workout/march.webp",
        "seconds": 60,
        "sets": 1,
        "rest": 25,
        "sides": 1
      },
      {
        "name": "Приставной шаг",
        "image": "assets/images/workout/side-step.webp",
        "seconds": 45,
        "sets": 2,
        "rest": 25,
        "sides": 1
      },
      {
        "name": "Приседания",
        "image": "assets/images/workout/squat.webp",
        "seconds": 40,
        "sets": 3,
        "rest": 25,
        "sides": 1
      },
      {
        "name": "Ягодичный мост",
        "image": "assets/images/workout/bridge.webp",
        "seconds": 40,
        "sets": 3,
        "rest": 25,
        "sides": 1
      },
      {
        "name": "Подъёмы на носки",
        "image": "assets/images/workout/heel-raise.webp",
        "seconds": 40,
        "sets": 2,
        "rest": 25,
        "sides": 1
      },
      {
        "name": "Растяжка икроножных мышц",
        "image": "assets/images/workout/calf-stretch.webp",
        "seconds": 30,
        "sets": 1,
        "rest": 25,
        "sides": 2
      },
      {
        "name": "Спокойное дыхание стоя",
        "image": "assets/images/workout/breathing.webp",
        "seconds": 40,
        "sets": 1,
        "rest": 25,
        "sides": 1
      }
    ]
  },
  {
    "name": "Всё тело, свой темп",
    "goal": "Всё тело",
    "xp": 60,
    "items": [
      {
        "name": "Шаг на месте",
        "image": "assets/images/workout/march.webp",
        "seconds": 60,
        "sets": 1,
        "rest": 25,
        "sides": 1
      },
      {
        "name": "Круги руками",
        "image": "assets/images/workout/arm-circles.webp",
        "seconds": 30,
        "sets": 1,
        "rest": 25,
        "sides": 1
      },
      {
        "name": "Приставной шаг",
        "image": "assets/images/workout/side-step.webp",
        "seconds": 45,
        "sets": 2,
        "rest": 25,
        "sides": 1
      },
      {
        "name": "Приседания",
        "image": "assets/images/workout/squat.webp",
        "seconds": 45,
        "sets": 3,
        "rest": 25,
        "sides": 1
      },
      {
        "name": "Отжимания с колен",
        "image": "assets/images/workout/knee-push.webp",
        "seconds": 35,
        "sets": 3,
        "rest": 25,
        "sides": 1
      },
      {
        "name": "Ягодичный мост",
        "image": "assets/images/workout/bridge.webp",
        "seconds": 40,
        "sets": 3,
        "rest": 25,
        "sides": 1
      },
      {
        "name": "Вытяжение руки и ноги на четвереньках",
        "image": "assets/images/workout/bird-dog.webp",
        "seconds": 40,
        "sets": 2,
        "rest": 25,
        "sides": 1
      },
      {
        "name": "Поза ребёнка",
        "image": "assets/images/workout/child.webp",
        "seconds": 40,
        "sets": 1,
        "rest": 25,
        "sides": 1
      },
      {
        "name": "Спокойное дыхание стоя",
        "image": "assets/images/workout/breathing.webp",
        "seconds": 45,
        "sets": 1,
        "rest": 25,
        "sides": 1
      }
    ]
  }
];