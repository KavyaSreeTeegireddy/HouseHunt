import React from 'react';
import { useParams } from 'react-router-dom';

export default function PropertyDetails() {
  const { id } = useParams();

  return (
    <div>
      <h3>Property Details</h3>
      <p>Viewing property with ID: {id}</p>
    </div>
  );
}
