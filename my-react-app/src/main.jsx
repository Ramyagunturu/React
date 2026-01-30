import { createRoot } from 'react-dom/client'

const myelement = (
  <table>
    <tr>
      <th>Name</th>
    </tr>
    <tr>
      <td>Ramya</td>
    </tr>
    <tr>
      <td>Kavya</td>
    </tr>
  </table>
);

createRoot(document.getElementById('root')).render(
  myelement
)
