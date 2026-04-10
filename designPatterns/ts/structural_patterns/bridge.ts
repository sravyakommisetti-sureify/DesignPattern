// Bridge pattern
// We use this patttern to divide the implementaion from the abstraction.
// We use this when we anticipate that both the abstractions and their implementations should be independently extensible by subclassing.
// This follows the open/closed principle. As we can introduce new abstractions and implementations without affecting the existing ones.

interface Theme {
  setProvideColor: (color: string) => void;
}

// we call these as concrete implementors. As they are implementing the implementor interface.
class DarkTheme implements Theme {
  setProvideColor = (color: string) => {
    console.log(`Dark theme with color ${color}`)
  }
}

class LightTheme implements Theme {
  setProvideColor = (color: string) => {
    console.log(`Light theme with color ${color}`)
  }
}

// We call these as abstractions. As they are defining the abstraction interface.
interface Application {
  render: () => void;
}

// We call these as refined abstractions. As they are extending the abstraction interface.
class MobileApp implements Application {
  theme: Theme
  constructor(theme: Theme) {
    this.theme = theme
  }
  render = () => {
    this.theme.setProvideColor('blue')
    console.log('Rendering mobile app')
  }
}

class WebApp implements Application {
  theme: Theme
  constructor(theme: Theme) {
    this.theme = theme
  }
  render = () => {
    this.theme.setProvideColor('red')
    console.log('Rendering web app')
  }
}

const darkTheme = new DarkTheme()
const lightTheme = new LightTheme()

const mobileApp = new MobileApp(darkTheme)
mobileApp.render()

const webApp = new WebApp(lightTheme)
webApp.render()