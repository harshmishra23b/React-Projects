import { motion } from 'framer-motion'

const Loader = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className='loader-container'
        >
            <div className='loader-spinner'></div>
            <p>Loading weather data ... </p>
        </motion.div>
    )
}

export default Loader