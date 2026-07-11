import { useState, useEffect } from "react";
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

const Cms = () => {
  // Input form field states
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [color, setColor] = useState("");
  const [density, setDensity] = useState("");
  const [origin, setOrigin] = useState("");
  const [pricePerUnit, setPricePerUnit] = useState("");
  const[image,setImage]=useState("");
  
  const [idData, setIdData] = useState(null);
  const [data, setData] = useState([]); 

  // Modals visibility states
  const [show, setShow] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [showEdit, setShowEdit] = useState(false);

  // Modal Action Handlers
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  
  const handleCloseDelete = () => setShowDelete(false);
  const handleShowDelete = (dataId) => {
    setIdData(dataId);
    setShowDelete(true);
  };

  const handleCloseEdit = () => setShowEdit(false);
  const handleShowEdit = (item) => {
    setIdData(item._id);
    setName(item.name);
    setDescription(item.description);
    setColor(item.color);
    setDensity(item.density);
    setOrigin(item.origin);
    setPricePerUnit(item.pricePerUnit);

    setShowEdit(true);
  };

  // 1. GET API - Data loading logic
  const fetchWoodsData = async () => {
    try {
      const response = await fetch("https://mywoods-backend-r8k3.onrender.com/api/woods");
      const result = await response.json();
      if (Array.isArray(result)) {
        setData(result);
      } else if (result && Array.isArray(result.data)) {
        setData(result.data);
      }
    } catch (error) {
      console.error("Data load tracking error:", error);
    }
  };

  useEffect(() => {
    fetchWoodsData();
  }, []);

  // 2. POST API - New item creation
  const callPostAPI = async () => {
    const token = localStorage.getItem("token");
    try {
      const raw = {
        name,
        description,
        type: "hardwood",
        origin,
        color,
        density: Number(density),
        pricePerUnit: Number(pricePerUnit),
        available: true,
        image,
      };

      const response = await fetch("https://mywoods-backend-r8k3.onrender.com/api/woods", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(raw),
      });

      await response.json();
      resetForm();
      handleClose();
      fetchWoodsData();
    } catch (error) {
      console.log(error);
    }
  };

  // 3. PUT API - Edit / Update
  const callEditAPI = async () => {
    const token = localStorage.getItem("token");
    try {
      const raw = {
        name,
        description,
        origin,
        color,
        density: Number(density),
        pricePerUnit: Number(pricePerUnit),
        image,
      };

      const response = await fetch("https://mywoods-backend-r8k3.onrender.com/api/woods/" + idData, {
        method: "PUT",
        headers: {
          "content-type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(raw),
      });

      await response.json();
      resetForm();
      handleCloseEdit();
      fetchWoodsData();
    } catch (error) {
      console.log(error);
    }
  };

  // 4. DELETE API - Complete backend item delete
  const callDeleteAPI = async () => {
    const token = localStorage.getItem("token");
    try {
      const response = await fetch("https://mywoods-backend-r8k3.onrender.com/api/woods/" + idData, {
        method: "DELETE",
        headers: {
          "content-type": "application/json",
          "Authorization": `Bearer ${token}`
        },
      });

      await response.json();
      handleCloseDelete();
      fetchWoodsData();
    } catch (error) {
      console.log(error);
    }
  };

  const resetForm = () => {
    setName("");
    setDescription("");
    setColor("");
    setDensity("");
    setOrigin("");
    setPricePerUnit("");
    setImage("");
  };

  return (
    <>
      {/* Puraane wrappers ko ek block display alignment me fix kar diya hai */}
      <div className="table-top-container" style={{ display: "block", width: "100%", clear: "both" }}>
        
        {/* Header content holding Add Woods button inside your clean workflow */}
        <div className="table-wrapper" style={{ width: "100%", marginBottom: "20px" }}>
          <div className="table-header" style={{ display: "flex", justifyContent: "flex-end" }}>
            <Button variant="primary" onClick={() => { resetForm(); handleShow(); }}>
              Add Woods
            </Button>
          </div>
        </div>

        {/* Table container taking position exactly under the main action area */}
        <div className="table-container" style={{ width: "100%", display: "block", marginTop: "10px" }}>
          <table className="custom-table" style={{ width: "100%" }}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Description</th>
                <th>Color</th>
                <th>Density</th>
                <th>Origin</th>
                <th>Price</th>
                <th>Image</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {Array.isArray(data) && data.map((item) => (
                <tr key={item._id}>
                  <td>{item.name}</td>
                  <td>{item.description}</td>
                  <td>{item.color}</td>
                  <td>{item.density}</td>
                  <td>{item.origin}</td>
                  <td>${item.pricePerUnit}</td>
                  <td>{item.image}</td>
                  <td>
                    <Button variant="warning" size="sm" onClick={() => handleShowEdit(item)}>
                      Edit
                    </Button>
                    <Button variant="danger" size="sm" onClick={() => handleShowDelete(item._id)}>
                      Delete
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 1. Add Entry Modal Popup Box */}
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Add New Wood Entry</Modal.Title>
        </Modal.Header>
        <Modal.Body className="modal-inputs-wrapper">
          <input className="form-control" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
          <input className="form-control" placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
          <input className="form-control" placeholder="Color" value={color} onChange={(e) => setColor(e.target.value)} />
          <input className="form-control" placeholder="Density" value={density} onChange={(e) => setDensity(e.target.value)} />
          <input className="form-control" placeholder="Origin" value={origin} onChange={(e) => setOrigin(e.target.value)} />
          <input className="form-control" placeholder="Price Per Unit" value={pricePerUnit} onChange={(e) => setPricePerUnit(e.target.value)} />
        <input className="form-control"   placeholder="Image of the wood" value={image} onChange={(e)=>setImage(e.target.value)}/>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>Cancel</Button>
          <Button variant="success" onClick={callPostAPI}>Save Item</Button>
        </Modal.Footer>
      </Modal>

      {/* 2. Active Working Edit Modal Logic Popup Box */}
      <Modal show={showEdit} onHide={handleCloseEdit}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Wood Entry</Modal.Title>
        </Modal.Header>
        <Modal.Body className="modal-inputs-wrapper">
          <input className="form-control" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
          <input className="form-control" placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
          <input className="form-control" placeholder="Color" value={color} onChange={(e) => setColor(e.target.value)} />
          <input className="form-control" placeholder="Density" value={density} onChange={(e) => setDensity(e.target.value)} />
          <input className="form-control" placeholder="Origin" value={origin} onChange={(e) => setOrigin(e.target.value)} />
          <input className="form-control" placeholder="Price Per Unit" value={pricePerUnit} onChange={(e) => setPricePerUnit(e.target.value)} />
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseEdit}>Cancel</Button>
          <Button variant="warning" onClick={callEditAPI}>Update Changes</Button>
        </Modal.Footer>
      </Modal>

      {/* 3. Delete Confirmation Modal Dialog */}
      <Modal show={showDelete} onHide={handleCloseDelete}>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Delete</Modal.Title>
        </Modal.Header>
        <Modal.Body>Do you really want to delete it?</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseDelete}>No</Button>
          <Button variant="danger" onClick={callDeleteAPI}>Yes, Delete</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default Cms;