import { CheckCircle, CircleAlert, AlertTriangle, Info } from 'lucide-react';
import './FeedbackAlert.css'

function FeedbackAlert({type='info', title, message, children}){
    const alertIcons ={
        success: CheckCircle,
        error: CircleAlert,
        warning: AlertTriangle,
        info: Info,
    }

    const Icon= alertIcons[type || Info]
    
    return (
        <div className={`feedback-alert feedback-alert-${type}`}>
            <Icon size={22}/>
            <div className='feedback-alert-content'>
                <strong>{title}</strong>

                {message && <p>{message}</p>}

                {children}

            </div>

        </div>
    )
}

export default FeedbackAlert;