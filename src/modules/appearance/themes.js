import _ from 'lodash-es'

const common = {
    color: {
        transparent: 'transparent',
        warning: '#A2845E',
        danger: '#E52E1B',
        info: '#465C7D',

        yellow: '#F7C300',
        purple: '#7150E7',
        blue: '#1988E0',
        green: '#1aa051',
        asphalt: '#8791A1',
        orange: '#F57416',
        white: '#ffffff',
        black: '#000000',
        red: '#F0665C',
        brown: 'brown',
        cyan: 'cyan',
        gray: 'gray',
        indigo: 'indigo',
        pink: 'pink',
        teal: 'teal',

        google: '#EA4335',

        article: '#ec8122',
        image: '#1aa051',
        video: '#625AC3',
        audio: '#975DA8',
        document: '#6a7c93',
        book: '#A2845E',
        important: '#F44336',
        broken: '#8791A1',
        tag: '#8791A1',
        duplicate: '#14A2A1',
        created: '#975DA8',
        highlights: '#975DA8',
        reminder: '#e48748'
    },

    text: {},

    background: {
        warning: '#fff3cd',
        info: '#CDE1FE',
        danger: '#f8d7da'
    }
}

const light = _.merge({}, common, {
    dark: false,

    color: {
        accent: '#1988E0',
        border: '#00000040'
    },

    text: {
        regular: '#000000',
        secondary: '#7F7F7F',
        tertiary: '#999999',
        disabled: '#00000040'
    },

    background: {
        regular: '#ffffff',
        alternative: '#F0F0F0',
        sidebar: '#F6F5F4',
        disabled: '#00000015',
        keyboard: '#D4D7DD',
    }
})

const dark = _.merge({}, common, {
    dark: true,

    color: {
        accent: '#dcc28f',
        border: '#ffffff30'
    },

    text: {
        regular: '#ffffff',
        secondary: '#999999',
        tertiary: '#737373',
        disabled: '#ffffff40'
    },

    background: {
        regular: '#111213',
        alternative: '#252628',
        sidebar: '#0F0F10',
        disabled: '#ffffff10',
        keyboard: '#333434'
    }
})

const oled = _.merge({}, dark, {
    background: {
        regular: '#000000',
        alternative: '#262626',
        sidebar: '#000000'
    }
})

const fire = _.merge({}, dark, {
    color: {
        accent: '#FF7847',
        orange: '#FF7847',
        border: '#D98B6240'
    },
    text: {
        regular: '#F6E9DC',
        secondary: '#C9AD98',
        tertiary: '#9C806B',
        disabled: '#80634F'
    },
    background: {
        regular: '#241708',
        alternative: '#302013',
        sidebar: '#1D1209',
        disabled: '#FFFFFF0D',
        keyboard: '#3A291D'
    },
    glass: {
        surface: 'rgba(255, 232, 213, 0.055)',
        raised: 'rgba(255, 232, 213, 0.085)',
        border: 'rgba(255, 205, 174, 0.16)',
        highlight: 'rgba(255, 255, 255, 0.10)'
    }
})

export default {
    light,
    dark,
    oled,
    fire
}