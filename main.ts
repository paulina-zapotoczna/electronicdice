let result = 0
input.onGesture(Gesture.Shake, function () {
    result = randint(1, 6)
    if (result == 1) {
        basic.showNumber(result)
        basic.pause(500)
        basic.clearScreen()
    } else if (result == 2) {
        basic.showNumber(result)
        basic.pause(500)
        basic.clearScreen()
    } else if (result == 3) {
        basic.showNumber(result)
        basic.pause(500)
        basic.clearScreen()
    } else if (result == 4) {
        basic.showNumber(result)
        basic.pause(500)
        basic.clearScreen()
    } else if (result == 5) {
        basic.showNumber(result)
        basic.pause(500)
        basic.clearScreen()
    } else {
        basic.showNumber(result)
        basic.pause(500)
        basic.clearScreen()
    }
})
basic.forever(function () {
	
})
