import { WiDaySunny, WiRain, WiCloudy, WiSnow, WiThunderstorm, WiFog } from 'react-icons/wi';

const WeatherIcon = ({ code, small = false }) => {
    const size = small ? 24 : 64
    const iconMap = {
        '01': <WiDaySunny size={size} />,
        '02': <WiDaySunny size={size}></WiDaySunny>,
        '03': <WiCloudy size={size} />,
        '04': <WiCloudy size={size} />,
        '09': <WiRain size={size} />,
        '10': <WiRain size={size} />,
        '11': <WiThunderstorm size={size} />,
        '13': <WiSnow size={size} />,
        '50': <WiFog size={ size} />        
    }

    return iconMap[code.substring(0, 2)] || <WiDaySunny size={ size} />
}

export default WeatherIcon;