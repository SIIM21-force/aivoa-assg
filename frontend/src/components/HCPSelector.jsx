import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setSelectedHcp } from '../store/interactionsSlice';

export default function HCPSelector() {
  const dispatch = useDispatch();
  const selectedHcpId = useSelector((state) => state.interactions.selectedHcpId);

  // In a real app we'd fetch this from the FastAPI `/api/hcps` endpoint using useEffect
  // For the demo we keep it static
  const staticHcps = [
    { id: 1, name: "Dr. Smith - Cardiology" },
    { id: 2, name: "Dr. Adams - Pediatrics" },
    { id: 3, name: "Dr. Jane - Oncology" }
  ];

  return (
    <div className="glass-panel" style={{ padding: '1.5rem' }}>
      <div className="form-group" style={{ marginBottom: 0 }}>
        <label>Selected Healthcare Professional</label>
        <select 
          value={selectedHcpId || ""} 
          onChange={(e) => dispatch(setSelectedHcp(parseInt(e.target.value)))}
        >
          <option value="" disabled>Select an HCP to begin logging...</option>
          {staticHcps.map(hcp => (
            <option key={hcp.id} value={hcp.id}>{hcp.name}</option>
          ))}
        </select>
      </div>
    </div>
  );
}
