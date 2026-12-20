const moves = [
  {
    "name": "Шаг на месте",
    "image": "assets/images/exercises/march.png",
    "seconds": 45,
    "sets": 1,
    "rest": 15,
    "sides": 1
  },
  {
    "name": "Круги плечами",
    "image": "assets/images/exercises/shoulders.png",
    "seconds": 30,
    "sets": 1,
    "rest": 15,
    "sides": 1
  },
  {
    "name": "Круги руками",
    "image": "assets/images/exercises/arm-circles.png",
    "seconds": 30,
    "sets": 1,
    "rest": 15,
    "sides": 1
  },
  {
    "name": "Приставной шаг",
    "image": "assets/images/exercises/side-step.png",
    "seconds": 45,
    "sets": 2,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Джампинг-джек",
    "image": "assets/images/exercises/jumping-jack.png",
    "seconds": 30,
    "sets": 2,
    "rest": 25,
    "sides": 1
  },
  {
    "name": "Приседания",
    "image": "assets/images/exercises/squat.png",
    "seconds": 40,
    "sets": 2,
    "rest": 30,
    "sides": 1
  },
  {
    "name": "Вставание со стула",
    "image": "assets/images/exercises/chair-squat.png",
    "seconds": 40,
    "sets": 2,
    "rest": 30,
    "sides": 1
  },
  {
    "name": "Подъёмы на носки",
    "image": "assets/images/exercises/heel-raise.png",
    "seconds": 35,
    "sets": 2,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Отжимания от стены",
    "image": "assets/images/exercises/wall-push.png",
    "seconds": 40,
    "sets": 2,
    "rest": 30,
    "sides": 1
  },
  {
    "name": "Отжимания с колен",
    "image": "assets/images/exercises/knee-push.png",
    "seconds": 40,
    "sets": 2,
    "rest": 35,
    "sides": 1
  },
  {
    "name": "Тяга резинки к поясу",
    "image": "assets/images/exercises/band-row.png",
    "seconds": 40,
    "sets": 2,
    "rest": 30,
    "sides": 1
  },
  {
    "name": "Ягодичный мост",
    "image": "assets/images/exercises/bridge.png",
    "seconds": 40,
    "sets": 2,
    "rest": 30,
    "sides": 1
  },
  {
    "name": "Поочерёдное опускание руки и ноги",
    "image": "assets/images/exercises/dead-bug.png",
    "seconds": 35,
    "sets": 2,
    "rest": 25,
    "sides": 1
  },
  {
    "name": "Вытяжение руки и ноги на четвереньках",
    "image": "assets/images/exercises/bird-dog.png",
    "seconds": 35,
    "sets": 2,
    "rest": 25,
    "sides": 1
  },
  {
    "name": "Подъём коленей стоя",
    "image": "assets/images/exercises/standing-knee.png",
    "seconds": 35,
    "sets": 2,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Планка на предплечьях",
    "image": "assets/images/exercises/plank.png",
    "seconds": 20,
    "sets": 2,
    "rest": 30,
    "sides": 1
  },
  {
    "name": "Раскрытие плеч стоя",
    "image": "assets/images/exercises/chest-open.png",
    "seconds": 30,
    "sets": 1,
    "rest": 10,
    "sides": 1
  },
  {
    "name": "Растяжка икроножных мышц",
    "image": "assets/images/exercises/calf-stretch.png",
    "seconds": 20,
    "sets": 1,
    "rest": 10,
    "sides": 2
  },
  {
    "name": "Поза ребёнка",
    "image": "assets/images/exercises/child.png",
    "seconds": 30,
    "sets": 1,
    "rest": 10,
    "sides": 1
  },
  {
    "name": "Спокойное дыхание стоя",
    "image": "assets/images/exercises/breathing.png",
    "seconds": 30,
    "sets": 1,
    "rest": 10,
    "sides": 1
  },
  {
    "name": "Повороты головы",
    "image": "assets/images/exercises/neck-turn.png",
    "seconds": 30,
    "sets": 1,
    "rest": 20,
    "sides": 2
  },
  {
    "name": "Наклоны головой",
    "image": "assets/images/exercises/neck-tilt.png",
    "seconds": 30,
    "sets": 1,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Вращения локтями",
    "image": "assets/images/exercises/elbow-circles.png",
    "seconds": 30,
    "sets": 1,
    "rest": 20,
    "sides": 2
  },
  {
    "name": "Разминка коленей",
    "image": "assets/images/exercises/knee-warmup.png",
    "seconds": 40,
    "sets": 1,
    "rest": 20,
    "sides": 2
  },
  {
    "name": "Разминка тазобедренных суставов",
    "image": "assets/images/exercises/hip-circles.png",
    "seconds": 40,
    "sets": 1,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Наклоны к ногам",
    "image": "assets/images/exercises/forward-fold.png",
    "seconds": 20,
    "sets": 3,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Выпады назад",
    "image": "assets/images/exercises/reverse-lunge.png",
    "seconds": 45,
    "sets": 3,
    "rest": 20,
    "sides": 2
  },
  {
    "name": "Берпи без прыжка",
    "image": "assets/images/exercises/burpee.png",
    "seconds": 45,
    "sets": 3,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Разминка: наклоны корпуса",
    "image": "assets/images/exercises/standing-side-bend.png",
    "seconds": 30,
    "sets": 1,
    "rest": 20,
    "sides": 2
  },
  {
    "name": "Разминка: повороты корпуса",
    "image": "assets/images/exercises/torso-rotation.png",
    "seconds": 30,
    "sets": 1,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Скручивания",
    "image": "assets/images/exercises/crunch.png",
    "seconds": 30,
    "sets": 3,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Обратные скручивания",
    "image": "assets/images/exercises/reverse-crunch.png",
    "seconds": 30,
    "sets": 2,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Боковая планка (левая)",
    "image": "assets/images/exercises/full-side-plank.png",
    "seconds": 30,
    "sets": 1,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Велосипед",
    "image": "assets/images/exercises/bicycle-crunch.png",
    "seconds": 30,
    "sets": 1,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Русский твист",
    "image": "assets/images/exercises/russian-twist.png",
    "seconds": 30,
    "sets": 1,
    "rest": 20,
    "sides": 2
  },
  {
    "name": "Подъёмы ног лёжа",
    "image": "assets/images/exercises/lying-leg-raise.png",
    "seconds": 30,
    "sets": 2,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Ножницы",
    "image": "assets/images/exercises/scissor-kicks.png",
    "seconds": 30,
    "sets": 1,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Растяжка пресса",
    "image": "assets/images/exercises/cobra-stretch.png",
    "seconds": 30,
    "sets": 1,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Отжимания от пола",
    "image": "assets/images/exercises/full-pushup.png",
    "seconds": 40,
    "sets": 3,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Обратные отжимания от стула",
    "image": "assets/images/exercises/chair-dip.png",
    "seconds": 40,
    "sets": 3,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Планка на прямых руках",
    "image": "assets/images/exercises/high-plank.png",
    "seconds": 40,
    "sets": 1,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Лодочка",
    "image": "assets/images/exercises/superman.png",
    "seconds": 20,
    "sets": 3,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Разведение рук с резинкой",
    "image": "assets/images/exercises/band-pull-apart.png",
    "seconds": 40,
    "sets": 3,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Разгибания рук с резинкой (трицепс)",
    "image": "assets/images/exercises/band-triceps.png",
    "seconds": 40,
    "sets": 3,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Сгибания рук с резинкой (бицепс)",
    "image": "assets/images/exercises/band-biceps.png",
    "seconds": 40,
    "sets": 3,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Подъёмы рук в стороны с резинкой",
    "image": "assets/images/exercises/band-lateral-raise.png",
    "seconds": 40,
    "sets": 3,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Растяжка плеча",
    "image": "assets/images/exercises/cross-body-shoulder.png",
    "seconds": 20,
    "sets": 1,
    "rest": 20,
    "sides": 2
  },
  {
    "name": "Растяжка трицепса",
    "image": "assets/images/exercises/triceps-stretch.png",
    "seconds": 20,
    "sets": 1,
    "rest": 20,
    "sides": 2
  },
  {
    "name": "Растяжка запястий",
    "image": "assets/images/exercises/wrist-stretch.png",
    "seconds": 20,
    "sets": 1,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Растяжка квадрицепса",
    "image": "assets/images/exercises/quadriceps-stretch.png",
    "seconds": 20,
    "sets": 1,
    "rest": 20,
    "sides": 2
  },
  {
    "name": "Растяжка задней поверхности бедра",
    "image": "assets/images/exercises/hamstring-stretch.png",
    "seconds": 40,
    "sets": 1,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Бабочка",
    "image": "assets/images/exercises/butterfly-stretch.png",
    "seconds": 40,
    "sets": 1,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Выпад с растяжкой",
    "image": "assets/images/exercises/hip-flexor-stretch.png",
    "seconds": 20,
    "sets": 1,
    "rest": 20,
    "sides": 2
  },
  {
    "name": "Скрутка сидя",
    "image": "assets/images/exercises/seated-twist.png",
    "seconds": 20,
    "sets": 1,
    "rest": 20,
    "sides": 2
  },
  {
    "name": "Поза кошки-коровы",
    "image": "assets/images/exercises/cat-cow.png",
    "seconds": 40,
    "sets": 1,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Растяжка спины лёжа",
    "image": "assets/images/exercises/supine-twist.png",
    "seconds": 20,
    "sets": 1,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Боковые выпады",
    "image": "assets/images/exercises/side-lunge.png",
    "seconds": 30,
    "sets": 2,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Приседания сумо",
    "image": "assets/images/exercises/sumo-squat.png",
    "seconds": 30,
    "sets": 2,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Стульчик у стены",
    "image": "assets/images/exercises/wall-sit.png",
    "seconds": 30,
    "sets": 2,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Отведение ноги в сторону",
    "image": "assets/images/exercises/standing-leg-side.png",
    "seconds": 30,
    "sets": 2,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Отведение ноги назад",
    "image": "assets/images/exercises/standing-leg-back.png",
    "seconds": 30,
    "sets": 2,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Ракушка лёжа на боку",
    "image": "assets/images/exercises/clamshell.png",
    "seconds": 30,
    "sets": 2,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Подъём ноги лёжа на боку",
    "image": "assets/images/exercises/side-leg-raise.png",
    "seconds": 30,
    "sets": 2,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Подъём согнутой ноги",
    "image": "assets/images/exercises/donkey-kick.png",
    "seconds": 30,
    "sets": 2,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Отведение ноги на четвереньках",
    "image": "assets/images/exercises/fire-hydrant.png",
    "seconds": 30,
    "sets": 2,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Боковая планка с колен",
    "image": "assets/images/exercises/side-plank-knees.png",
    "seconds": 30,
    "sets": 2,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Медленный скалолаз",
    "image": "assets/images/exercises/slow-climber.png",
    "seconds": 30,
    "sets": 2,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Касание пяткой пола",
    "image": "assets/images/exercises/heel-taps.png",
    "seconds": 30,
    "sets": 2,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Колено к груди лёжа",
    "image": "assets/images/exercises/knee-to-chest.png",
    "seconds": 30,
    "sets": 2,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Наклоны таза лёжа",
    "image": "assets/images/exercises/pelvic-tilt.png",
    "seconds": 30,
    "sets": 2,
    "rest": 20,
    "sides": 1
  },
  {
    "name": "Повороты грудного отдела",
    "image": "assets/images/exercises/thoracic-rotation.png",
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
        "image": "assets/images/exercises/neck-turn.png",
        "seconds": 30,
        "sets": 1,
        "rest": 20,
        "sides": 2
      },
      {
        "name": "Наклоны головой",
        "image": "assets/images/exercises/neck-tilt.png",
        "seconds": 30,
        "sets": 1,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Вращения плечами",
        "image": "assets/images/exercises/shoulders.png",
        "seconds": 30,
        "sets": 1,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Вращения локтями",
        "image": "assets/images/exercises/elbow-circles.png",
        "seconds": 30,
        "sets": 1,
        "rest": 20,
        "sides": 2
      },
      {
        "name": "Разминка коленей",
        "image": "assets/images/exercises/knee-warmup.png",
        "seconds": 40,
        "sets": 1,
        "rest": 20,
        "sides": 2
      },
      {
        "name": "Разминка тазобедренных суставов",
        "image": "assets/images/exercises/hip-circles.png",
        "seconds": 40,
        "sets": 1,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Наклоны к ногам",
        "image": "assets/images/exercises/forward-fold.png",
        "seconds": 20,
        "sets": 3,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Выпады назад",
        "image": "assets/images/exercises/reverse-lunge.png",
        "seconds": 45,
        "sets": 3,
        "rest": 20,
        "sides": 2
      },
      {
        "name": "Берпи без прыжка",
        "image": "assets/images/exercises/burpee.png",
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
        "image": "assets/images/exercises/standing-side-bend.png",
        "seconds": 30,
        "sets": 1,
        "rest": 20,
        "sides": 2
      },
      {
        "name": "Разминка: повороты корпуса",
        "image": "assets/images/exercises/torso-rotation.png",
        "seconds": 30,
        "sets": 1,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Разминка: подъёмы таза",
        "image": "assets/images/exercises/bridge.png",
        "seconds": 30,
        "sets": 1,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Скручивания",
        "image": "assets/images/exercises/crunch.png",
        "seconds": 30,
        "sets": 3,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Обратные скручивания",
        "image": "assets/images/exercises/reverse-crunch.png",
        "seconds": 30,
        "sets": 2,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Планка",
        "image": "assets/images/exercises/plank.png",
        "seconds": 30,
        "sets": 1,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Боковая планка (левая)",
        "image": "assets/images/exercises/full-side-plank.png",
        "seconds": 30,
        "sets": 1,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Боковая планка (правая)",
        "image": "assets/images/exercises/full-side-plank.png",
        "seconds": 30,
        "sets": 1,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Велосипед",
        "image": "assets/images/exercises/bicycle-crunch.png",
        "seconds": 30,
        "sets": 1,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Русский твист",
        "image": "assets/images/exercises/russian-twist.png",
        "seconds": 30,
        "sets": 1,
        "rest": 20,
        "sides": 2
      },
      {
        "name": "Подъёмы ног лёжа",
        "image": "assets/images/exercises/lying-leg-raise.png",
        "seconds": 30,
        "sets": 2,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Ножницы",
        "image": "assets/images/exercises/scissor-kicks.png",
        "seconds": 30,
        "sets": 1,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Растяжка пресса",
        "image": "assets/images/exercises/cobra-stretch.png",
        "seconds": 30,
        "sets": 1,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Поза ребёнка",
        "image": "assets/images/exercises/child.png",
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
        "image": "assets/images/exercises/arm-circles.png",
        "seconds": 30,
        "sets": 1,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Разминка: вращения плечами",
        "image": "assets/images/exercises/shoulders.png",
        "seconds": 30,
        "sets": 1,
        "rest": 20,
        "sides": 2
      },
      {
        "name": "Разминка: вращения локтями",
        "image": "assets/images/exercises/elbow-circles.png",
        "seconds": 30,
        "sets": 1,
        "rest": 20,
        "sides": 2
      },
      {
        "name": "Разминка: наклоны корпуса",
        "image": "assets/images/exercises/standing-side-bend.png",
        "seconds": 30,
        "sets": 1,
        "rest": 20,
        "sides": 2
      },
      {
        "name": "Отжимания от пола",
        "image": "assets/images/exercises/full-pushup.png",
        "seconds": 40,
        "sets": 3,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Обратные отжимания от стула",
        "image": "assets/images/exercises/chair-dip.png",
        "seconds": 40,
        "sets": 3,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Планка на прямых руках",
        "image": "assets/images/exercises/high-plank.png",
        "seconds": 40,
        "sets": 1,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Лодочка",
        "image": "assets/images/exercises/superman.png",
        "seconds": 20,
        "sets": 3,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Тяга резинки к поясу",
        "image": "assets/images/exercises/band-row.png",
        "seconds": 40,
        "sets": 3,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Разведение рук с резинкой",
        "image": "assets/images/exercises/band-pull-apart.png",
        "seconds": 40,
        "sets": 3,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Разгибания рук с резинкой (трицепс)",
        "image": "assets/images/exercises/band-triceps.png",
        "seconds": 40,
        "sets": 3,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Сгибания рук с резинкой (бицепс)",
        "image": "assets/images/exercises/band-biceps.png",
        "seconds": 40,
        "sets": 3,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Подъёмы рук в стороны с резинкой",
        "image": "assets/images/exercises/band-lateral-raise.png",
        "seconds": 40,
        "sets": 3,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Растяжка плеча",
        "image": "assets/images/exercises/cross-body-shoulder.png",
        "seconds": 20,
        "sets": 1,
        "rest": 20,
        "sides": 2
      },
      {
        "name": "Растяжка трицепса",
        "image": "assets/images/exercises/triceps-stretch.png",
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
        "image": "assets/images/exercises/arm-circles.png",
        "seconds": 30,
        "sets": 1,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Разминка: вращения плечами",
        "image": "assets/images/exercises/shoulders.png",
        "seconds": 30,
        "sets": 1,
        "rest": 20,
        "sides": 2
      },
      {
        "name": "Разминка: наклоны корпуса",
        "image": "assets/images/exercises/standing-side-bend.png",
        "seconds": 30,
        "sets": 1,
        "rest": 20,
        "sides": 2
      },
      {
        "name": "Разминка: вращения тазом",
        "image": "assets/images/exercises/hip-circles.png",
        "seconds": 30,
        "sets": 1,
        "rest": 20,
        "sides": 2
      },
      {
        "name": "Разминка: разогрев коленей",
        "image": "assets/images/exercises/knee-warmup.png",
        "seconds": 30,
        "sets": 1,
        "rest": 20,
        "sides": 2
      },
      {
        "name": "Растяжка плеча",
        "image": "assets/images/exercises/cross-body-shoulder.png",
        "seconds": 20,
        "sets": 1,
        "rest": 20,
        "sides": 2
      },
      {
        "name": "Растяжка трицепса",
        "image": "assets/images/exercises/triceps-stretch.png",
        "seconds": 20,
        "sets": 1,
        "rest": 20,
        "sides": 2
      },
      {
        "name": "Растяжка запястий",
        "image": "assets/images/exercises/wrist-stretch.png",
        "seconds": 20,
        "sets": 1,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Наклон к прямым ногам",
        "image": "assets/images/exercises/forward-fold.png",
        "seconds": 40,
        "sets": 1,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Растяжка квадрицепса",
        "image": "assets/images/exercises/quadriceps-stretch.png",
        "seconds": 20,
        "sets": 1,
        "rest": 20,
        "sides": 2
      },
      {
        "name": "Растяжка задней поверхности бедра",
        "image": "assets/images/exercises/hamstring-stretch.png",
        "seconds": 40,
        "sets": 1,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Бабочка",
        "image": "assets/images/exercises/butterfly-stretch.png",
        "seconds": 40,
        "sets": 1,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Выпад с растяжкой",
        "image": "assets/images/exercises/hip-flexor-stretch.png",
        "seconds": 20,
        "sets": 1,
        "rest": 20,
        "sides": 2
      },
      {
        "name": "Боковой наклон",
        "image": "assets/images/exercises/standing-side-bend.png",
        "seconds": 20,
        "sets": 1,
        "rest": 20,
        "sides": 2
      },
      {
        "name": "Скрутка сидя",
        "image": "assets/images/exercises/seated-twist.png",
        "seconds": 20,
        "sets": 1,
        "rest": 20,
        "sides": 2
      },
      {
        "name": "Поза кошки-коровы",
        "image": "assets/images/exercises/cat-cow.png",
        "seconds": 40,
        "sets": 1,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Поза ребёнка",
        "image": "assets/images/exercises/child.png",
        "seconds": 45,
        "sets": 1,
        "rest": 20,
        "sides": 1
      },
      {
        "name": "Растяжка спины лёжа",
        "image": "assets/images/exercises/supine-twist.png",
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
        "image": "assets/images/exercises/march.png",
        "seconds": 60,
        "sets": 1,
        "rest": 25,
        "sides": 1
      },
      {
        "name": "Приставной шаг",
        "image": "assets/images/exercises/side-step.png",
        "seconds": 45,
        "sets": 2,
        "rest": 25,
        "sides": 1
      },
      {
        "name": "Приседания",
        "image": "assets/images/exercises/squat.png",
        "seconds": 40,
        "sets": 3,
        "rest": 25,
        "sides": 1
      },
      {
        "name": "Ягодичный мост",
        "image": "assets/images/exercises/bridge.png",
        "seconds": 40,
        "sets": 3,
        "rest": 25,
        "sides": 1
      },
      {
        "name": "Подъёмы на носки",
        "image": "assets/images/exercises/heel-raise.png",
        "seconds": 40,
        "sets": 2,
        "rest": 25,
        "sides": 1
      },
      {
        "name": "Растяжка икроножных мышц",
        "image": "assets/images/exercises/calf-stretch.png",
        "seconds": 30,
        "sets": 1,
        "rest": 25,
        "sides": 2
      },
      {
        "name": "Спокойное дыхание стоя",
        "image": "assets/images/exercises/breathing.png",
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
        "image": "assets/images/exercises/march.png",
        "seconds": 60,
        "sets": 1,
        "rest": 25,
        "sides": 1
      },
      {
        "name": "Круги руками",
        "image": "assets/images/exercises/arm-circles.png",
        "seconds": 30,
        "sets": 1,
        "rest": 25,
        "sides": 1
      },
      {
        "name": "Приставной шаг",
        "image": "assets/images/exercises/side-step.png",
        "seconds": 45,
        "sets": 2,
        "rest": 25,
        "sides": 1
      },
      {
        "name": "Приседания",
        "image": "assets/images/exercises/squat.png",
        "seconds": 45,
        "sets": 3,
        "rest": 25,
        "sides": 1
      },
      {
        "name": "Отжимания с колен",
        "image": "assets/images/exercises/knee-push.png",
        "seconds": 35,
        "sets": 3,
        "rest": 25,
        "sides": 1
      },
      {
        "name": "Ягодичный мост",
        "image": "assets/images/exercises/bridge.png",
        "seconds": 40,
        "sets": 3,
        "rest": 25,
        "sides": 1
      },
      {
        "name": "Вытяжение руки и ноги на четвереньках",
        "image": "assets/images/exercises/bird-dog.png",
        "seconds": 40,
        "sets": 2,
        "rest": 25,
        "sides": 1
      },
      {
        "name": "Поза ребёнка",
        "image": "assets/images/exercises/child.png",
        "seconds": 40,
        "sets": 1,
        "rest": 25,
        "sides": 1
      },
      {
        "name": "Спокойное дыхание стоя",
        "image": "assets/images/exercises/breathing.png",
        "seconds": 45,
        "sets": 1,
        "rest": 25,
        "sides": 1
      }
    ]
  }
];