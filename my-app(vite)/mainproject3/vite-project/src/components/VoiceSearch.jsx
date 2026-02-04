import React, { useState, useEffect } from 'react';
import { Button, Alert } from 'react-bootstrap';
import { motion } from 'framer-motion';

const VoiceSearch = ({ onVoiceResult }) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [error, setError] = useState('');
  const [recognition, setRecognition] = useState(null);

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognitionInstance = new SpeechRecognition();
      
      recognitionInstance.continuous = false;
      recognitionInstance.interimResults = false;
      recognitionInstance.lang = 'en-US';

      recognitionInstance.onstart = () => {
        setIsListening(true);
        setError('');
        setTranscript('');
      };

      recognitionInstance.onresult = (event) => {
        const currentTranscript = event.results[0][0].transcript;
        setTranscript(currentTranscript);
        onVoiceResult(currentTranscript);
      };

      recognitionInstance.onerror = (event) => {
        setIsListening(false);
        setError(`Speech recognition error: ${event.error}`);
      };

      recognitionInstance.onend = () => {
        setIsListening(false);
      };

      setRecognition(recognitionInstance);
    } else {
      setError('Speech recognition is not supported in your browser. Try Chrome or Edge.');
    }

    return () => {
      if (recognition) {
        recognition.stop();
      }
    };
  }, [onVoiceResult]);

  const startListening = () => {
    if (recognition) {
      try {
        recognition.start();
      } catch (err) {
        setError('Could not start voice recognition. Please try again.');
      }
    }
  };

  const stopListening = () => {
    if (recognition) {
      recognition.stop();
    }
  };

  return (
    <div className="voice-search-container text-center">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Button
          variant="outline-light"
          className={`voice-btn rounded-circle p-4 ${isListening ? 'listening' : ''}`}
          onClick={isListening ? stopListening : startListening}
          style={{
            width: '80px',
            height: '80px',
            border: 'none',
            background: isListening 
              ? 'var(--primary-gradient)' 
              : 'linear-gradient(135deg, var(--accent-blue), var(--accent-teal))',
            color: 'white',
            fontSize: '1.5rem',
            position: 'relative',
            boxShadow: isListening ? 'var(--glow-red)' : 'var(--glow-teal)',
            transition: 'all 0.3s ease',
          }}
        >
          {isListening ? (
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <i className="bi bi-mic-mute"></i>
            </motion.div>
          ) : (
            <i className="bi bi-mic"></i>
          )}
          
          {isListening && (
            <motion.div
              className="position-absolute"
              style={{
                top: '-10px',
                right: '-10px',
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                background: 'var(--primary-red)',
              }}
              animate={{ scale: [1, 1.5, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
          )}
        </Button>
      </motion.div>

      <p className="text-muted mt-3 mb-0">
        {isListening ? 'Listening... Speak now!' : 'Click to search by voice'}
      </p>

      {transcript && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 p-3"
          style={{
            background: 'rgba(255, 255, 255, 0.05)',
            borderRadius: '15px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
          }}
        >
          <small className="text-muted d-block mb-1">You said:</small>
          <p className="mb-0 fw-bold">{transcript}</p>
        </motion.div>
      )}

      {error && (
        <Alert variant="danger" className="mt-3">
          <small>{error}</small>
        </Alert>
      )}
    </div>
  );
};

export default VoiceSearch;