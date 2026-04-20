namespace SpriteKind {
    export const Item = SpriteKind.create()
    export const Cauldron = SpriteKind.create()
    export const Hi = SpriteKind.create()
    export const Hello = SpriteKind.create()
    export const C2 = SpriteKind.create()
    export const C3 = SpriteKind.create()
    export const C4 = SpriteKind.create()
}
sprites.onOverlap(SpriteKind.Player, SpriteKind.Item, function (sprite, otherSprite) {
    if (otherSprite == mySprite4) {
        holding = 2
        sprites.destroy(otherSprite, effects.blizzard, 500)
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.C3, function (sprite, otherSprite) {
    if (holding == 3) {
        info.changeScoreBy(1)
        holding = -1
        pause(500)
    } else {
        info.changeLifeBy(-1)
        holding = 0
        pause(1000)
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Cauldron, function (sprite, otherSprite) {
    if (holding == 1) {
        info.changeScoreBy(1)
        holding = -1
        pause(500)
    } else {
        info.changeLifeBy(-1)
        holding = 0
        pause(1000)
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.C4, function (sprite, otherSprite) {
    if (holding == 4) {
        info.changeScoreBy(1)
        holding = -1
        pause(1000)
    } else {
        info.changeLifeBy(-1)
        holding = 0
        pause(1000)
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Hello, function (sprite, otherSprite) {
    if (otherSprite == mySprite6) {
        holding = 4
        sprites.destroy(otherSprite, effects.trail, 500)
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Hi, function (sprite, otherSprite) {
    if (otherSprite == mySprite5) {
        holding = 3
        sprites.destroy(otherSprite, effects.starField, 500)
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    if (otherSprite == mySprite2) {
        holding = 1
        sprites.destroy(otherSprite, effects.fire, 500)
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.C2, function (sprite, otherSprite) {
    if (holding == 2) {
        info.changeScoreBy(1)
        holding = -1
        pause(500)
    } else {
        info.changeLifeBy(-1)
        holding = 0
        pause(1000)
    }
})
let mySprite6: Sprite = null
let mySprite5: Sprite = null
let mySprite4: Sprite = null
let mySprite2: Sprite = null
let holding = 0
tiles.setCurrentTilemap(tilemap`level1`)
let mySprite = sprites.create(img`
    ..........88............
    .........8..8...........
    ........888.5...........
    ........888.............
    .......88588............
    ......8855588...........
    ......8858588...........
    .....555888555..........
    ......1ddddd1...........
    .....1ddfdfdd1..........
    ......1ddddd1...........
    ......1d111d1...........
    ......11d2d11...........
    .....581111185...444444.
    .....858111858....e44e..
    .....885818588888deeee..
    .....888585888888deeee..
    .....888858888888deeee..
    .....888888888..........
    ........................
    ........................
    ........................
    ........................
    ........................
    `, SpriteKind.Player)
controller.moveSprite(mySprite)
mySprite.setPosition(78, 60)
scene.cameraFollowSprite(mySprite)
info.setLife(3)
info.startCountdown(120)
holding = 0
mySprite2 = sprites.create(img`
    . . . . . . . . 4 4 4 4 4 . . . 
    . . . . . . . 4 4 4 4 5 4 . . . 
    . . . . . . 4 4 4 5 4 4 4 . . . 
    . . . . . . 4 5 4 4 5 4 5 4 . . 
    . . . . . . . 4 5 e e e . . . . 
    . . . . . . . . e 4 e 4 5 . . . 
    . . . . . . . 4 e 4 e 4 . . . . 
    . . . . . . . . 4 e e 4 4 4 . . 
    . . . . . . . . e e 4 e . . . . 
    . . . . . . . 4 4 e 5 4 4 4 . . 
    . . . . . 4 e 5 e 5 e e 4 4 4 . 
    . . . . 4 . 4 4 e e e e . 4 4 . 
    . . . . . 4 e 5 e 4 4 e e . . . 
    . . . . . . . . 4 . 5 . e e . . 
    . . . . . . . e . . e . 4 e e . 
    . . . . . . . . . . . e . . . . 
    `, SpriteKind.Food)
mySprite2.setPosition(90, 10)
let mySprite3 = sprites.create(img`
    . . . . . 4 . 4 . 4 . 4 . 4 . . 
    . . 4 4 4 4 4 4 4 4 4 4 4 4 4 4 
    . . . . 4 4 4 4 4 4 4 4 4 4 4 . 
    . . . 4 f f 4 f f 4 f f 4 f f 4 
    . . . 4 f f f 1 1 f 1 1 4 4 f 4 
    . . 4 . . 4 f f f f f f f f . . 
    . . . . . 4 4 f f f f f f f . . 
    . . . . . f 4 f f f f 4 f f . . 
    . . . . . f 4 f f f f 4 f f . . 
    . . . . . f 4 f f f f 4 4 f . . 
    . . . . . 4 f f f f f f 4 4 . . 
    . . . . . f f f f f f f f f . . 
    . . . . . f e e e e e e e f . . 
    . . . . . e e e e e e e e e . . 
    . . . . . . . e . . . e . . . . 
    . . . . . . e e . . . e e . . . 
    `, SpriteKind.Cauldron)
mySprite3.setPosition(142, 11)
mySprite4 = sprites.create(img`
    . . . . . . 9 9 . . . . . . . . 
    . . . . . . 9 1 9 . . . . . . . 
    . . 9 9 . . 9 1 9 . . 9 9 . . . 
    . . 9 1 9 . 9 1 9 9 9 1 9 . . . 
    . . . 9 1 9 9 1 9 9 1 9 . . . . 
    9 9 9 9 9 1 9 1 1 1 9 . . . . . 
    9 1 1 1 1 1 1 1 1 9 9 9 9 9 9 9 
    . 9 9 9 9 9 1 1 1 1 1 1 1 1 1 9 
    . . . . . 9 1 1 1 9 9 9 9 9 9 . 
    . . . . 9 1 9 1 9 1 9 . . . . . 
    . . . 9 1 9 9 1 9 9 1 9 . . . . 
    . . 9 9 9 . 9 1 9 . 9 1 9 . . . 
    . . 9 9 . . 9 1 9 . . 9 9 . . . 
    . . . . . . 9 1 9 . . . . . . . 
    . . . . . . 9 1 9 . . . . . . . 
    . . . . . . 9 9 . . . . . . . . 
    `, SpriteKind.Item)
mySprite4.setPosition(78, 103)
mySprite5 = sprites.create(img`
    . . . . . . . . . . . . 
    . . . . . 1 1 1 . . . . 
    . . . . 1 1 1 1 1 . . . 
    . . . 1 1 1 1 1 1 1 . . 
    . . 1 1 1 1 1 1 1 1 1 . 
    . . 1 1 1 1 1 1 1 1 1 . 
    . . 1 1 1 1 1 1 1 1 1 . 
    . . 1 1 1 1 1 1 1 1 1 . 
    . . . 1 1 1 1 1 1 1 . . 
    . . . . 1 1 1 1 1 . . . 
    . . . . . 1 1 1 . . . . 
    . . . . . . . . . . . . 
    `, SpriteKind.Hi)
mySprite5.setPosition(135, 56)
mySprite6 = sprites.create(img`
    . . . . . . . . 5 5 1 5 5 5 1 . 
    . . . . . . . 5 5 1 5 5 1 1 . . 
    . . . . . . 5 1 1 5 . . . . . . 
    . . . . . 5 1 5 5 . . . . . . . 
    . . . . 5 1 5 5 . . . . . . . . 
    . . . 5 1 5 . . . . . . . . . . 
    . . . 5 5 1 5 . . . . . . . . . 
    . . . . 5 1 1 1 5 . . . . . . . 
    . . . . . . 5 5 1 5 1 5 . . . . 
    . . . . . . . 5 1 1 5 . . . . . 
    . . . . . . 5 1 5 5 1 . . . . . 
    . . . . . 5 1 5 5 . . . . . . . 
    . . . . 5 1 5 . . . . . . . . . 
    . . . 5 1 5 . . . . . . . . . . 
    1 . 5 1 5 5 . . . . . . . . . . 
    5 5 1 5 . . . . . . . . . . . . 
    `, SpriteKind.Hello)
mySprite6.setPosition(19, 49)
let mySprite7 = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . 9 9 . . . 9 9 . . . 
    . . . . f f 9 f 9 9 9 f 9 9 f . 
    . . . . . f f f f f f f f f . . 
    . . . . . 9 f f f f f f 9 f . . 
    . . . . . 9 f f f f f f f f . . 
    . . . . . f 9 f f f f 9 f f . . 
    . . . . . f f f f f f f f f . . 
    . . . . . f 9 f f f f f 9 f . . 
    . . . . . f f f f f f f f f . . 
    . . . . . f e e e e e e e f . . 
    . . . . . e e e e e e e e e . . 
    . . . . . . . e . . . e . . . . 
    `, SpriteKind.C2)
mySprite7.setPosition(20, 13)
let mySprite8 = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . 1 1 1 1 1 1 . . . 
    . . . . . . 1 1 1 1 1 1 1 1 . . 
    . . . . . f f 1 1 1 1 1 1 f f . 
    . . . . . . f 1 1 f f 1 1 f . . 
    . . . . . . f f f f f f f f . . 
    . . . . . . 1 f f f f f f 1 . . 
    . . . . . . f f f f f f f f . . 
    . . . . . . f 1 f f f f f f . . 
    . . . . . . f f f f f f 1 f . . 
    . . . . . . f f f f f f f f . . 
    . . . . . . e e e e e e e e . . 
    . . . . . . . . e . . e . . . . 
    . . . . . . . e e . . e e . . . 
    `, SpriteKind.C3)
mySprite8.setPosition(12, 109)
let mySprite9 = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . 5 . . 5 5 . . . . 
    . . . . . . . 5 . . 5 . . 5 . . 
    . . . . 5 5 . 5 5 5 . . 5 5 . . 
    . . . . . 5 5 5 5 5 5 5 5 5 5 5 
    . . . . . f f 5 f f f 5 f 5 f 5 
    . . . . . . f 5 f f f 5 5 f . . 
    . . . . . . f 5 f f f f 5 f . . 
    . . . . . . f f f f f f 5 f . . 
    . . . . . . 5 f f f f f f f . . 
    . . . . . . f f f f f f f f . . 
    . . . . . . f f f f f f f f . . 
    . . . . . . e e e e e e e e . . 
    . . . . . . . . e . . e . . . . 
    `, SpriteKind.C4)
mySprite9.setPosition(143, 105)
game.onUpdate(function () {
    if (holding == 0) {
        mySprite.sayText("Nothing")
    }
    if (holding == 1) {
        mySprite.sayText("Fire")
    }
    if (holding == 2) {
        mySprite.sayText("Freeze")
    }
    if (holding == 3) {
        mySprite.sayText("Moon")
    }
    if (holding == 4) {
        mySprite.sayText("Thunder")
    }
})
game.onUpdate(function () {
    if (info.score() == 4) {
        game.gameOver(true)
    }
})
