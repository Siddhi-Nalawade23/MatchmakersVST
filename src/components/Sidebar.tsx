import ListGroup from "react-bootstrap/esm/ListGroup";


function Sidebar() {

  return (
    <div>
      <ListGroup as="ol" numbered>
      <ListGroup.Item as="li">Cras justo odio</ListGroup.Item>
      <ListGroup.Item as="li">Cras justo odio</ListGroup.Item>
      <ListGroup.Item as="li">Cras justo odio</ListGroup.Item>
    </ListGroup>
    </div>
  )
}
export default Sidebar;