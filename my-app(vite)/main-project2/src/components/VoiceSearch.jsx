import React, { useState } from 'react';
import { Button, Tooltip, OverlayTrigger } from 'react-bootstrap';

const VoiceSearch = ({ onVoiceResult }) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');

  const startListening = () => {
    if ('webkitSpeechRecognition' in window) {
      const recognition = new window.webkitSpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      
      recognition.onstart = () => {
        setIsListening(true);
      };
      
      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setTranscript(transcript);
        onVoiceResult(transcript);
      };
      
      recognition.onend = () => {
        setIsListening(false);
      };
      
      recognition.start();
    } else {
      alert('Speech recognition is not supported in this browser.');
    }
  };

  return (
    <div className="voice-search mb-3">
      <OverlayTrigger
        placement="top"
        overlay={<Tooltip>Click to search by voice</Tooltip>}
      >
        <Button
          variant={isListening ? 'danger' : 'outline-primary'}
          onClick={startListening}
          className="rounded-circle p-3"
          disabled={isListening}
        >
          <i className={`bi ${isListening ? 'bi-mic-mute' : 'bi-mic'} fs-4`}></i>
        </Button>
      </OverlayTrigger>
      
      {transcript && (
        <div className="mt-2 p-2 bg-light rounded">
          <small className="text-muted">You said:</small>
          <p className="mb-0 fw-bold">{transcript}</p>
        </div>
      )}
    </div>
  );
};

export default VoiceSearch;