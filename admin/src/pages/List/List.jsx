import React from 'react'
import "./List.css"
import { useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const List = ({ url }) => {

  const navigate = useNavigate();
  const [list, setList] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);

  const fetchList = async () => {
    const respone = await axios.get(`${url}/api/food/list`);
    if (respone.data.success) {
      setList(respone.data.data);
    }
    else {
      toast.error("Error")
    }
  }

  const removeFood = (foodItem) => {
    // Show confirmation modal
    setItemToDelete(foodItem);
    setShowConfirmModal(true);
  }

  const confirmDelete = async () => {
    try {
      const response = await axios.post(`${url}/api/food/remove`, { id: itemToDelete._id });
      if (response.data.success) {
        toast.success(response.data.message)
        await fetchList();
      }
      else {
        toast.error("Error");
      }
    } catch (error) {
      console.log(error);
      toast.error("Error deleting item");
    } finally {
      setShowConfirmModal(false);
      setItemToDelete(null);
    }
  }

  const cancelDelete = () => {
    setShowConfirmModal(false);
    setItemToDelete(null);
  }

  useEffect(() => {
    fetchList();
  }, [])

  // Filter items based on search
  const filteredList = list.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className='list add flex-col'>
      <div className="list-header">
        <h3>Danh sách món ăn</h3>
        <div className="list-search">
          <input
            type="text"
            placeholder="Tìm theo tên hoặc danh mục..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="list-search-input"
          />
        </div>
      </div>

      <div className="list-table">
        <div className="list-table-format title">
          <b>Hình ảnh</b>
          <b>Tên</b>
          <b>Danh mục</b>
          <b>Giá</b>
          <b>Thao tác</b>
        </div>
        {filteredList.length === 0 ? (
          <div className="list-empty-state">
            <p>Không tìm thấy kết quả phù hợp</p>
          </div>
        ) : (
          filteredList.map((item, index) => {
            const categoryTranslations = {
              "Salad": "Salad",
              "Rolls": "Cuốn",
              "Deserts": "Tráng miệng",
              "Sandwich": "Bánh mì",
              "Cake": "Bánh ngọt",
              "Pure Veg": "Chay",
              "Pasta": "Cơm",
              "Noodles": "Bún",
              "Rice": "Cơm",
              "Soup": "Súp"
            };
            return (
              <div key={index} className="list-table-format">
                <img src={`${url}/images/` + item.image} alt="" />
                <p>{item.name}</p>
                <p className="item-category">{categoryTranslations[item.category] || item.category}</p>
                <p className="item-price">{item.price.toLocaleString('vi-VN')} đ</p>
                <div className="item-actions">
                  <button
                    onClick={() => navigate(`/edit/${item._id}`)}
                    className='item-edit-btn'
                    title="Sửa món ăn"
                  >
                    Sửa
                  </button>
                  <button
                    onClick={() => removeFood(item)}
                    className='item-delete-btn'
                    title="Xóa món ăn"
                  >
                    Xóa
                  </button>
                </div>
              </div>
            )
          })
        )}
      </div>

      {/* Confirmation Modal */}
      {showConfirmModal && itemToDelete && (
        <div className="confirm-modal-overlay">
          <div className="confirm-modal">
            <div className="confirm-modal-header">
              <h3>Xác Nhận Xóa Món Ăn</h3>
            </div>
            <div className="confirm-modal-body">
              <p>Bạn có chắc chắn muốn xóa món ăn này không?</p>
              <p className="confirm-modal-warning">
                ⚠️ Hành động này không thể hoàn tác!
              </p>
              <div className="confirm-modal-item-info">
                <div className="confirm-modal-item-image">
                  <img src={`${url}/images/${itemToDelete.image}`} alt={itemToDelete.name} />
                </div>
                <div className="confirm-modal-item-details">
                  <p><strong>Tên:</strong> {itemToDelete.name}</p>
                  <p><strong>Danh mục:</strong> {itemToDelete.category}</p>
                  <p><strong>Giá:</strong> ${itemToDelete.price}</p>
                </div>
              </div>
            </div>
            <div className="confirm-modal-footer">
              <button
                onClick={cancelDelete}
                className="confirm-modal-cancel"
              >
                Hủy
              </button>
              <button
                onClick={confirmDelete}
                className="confirm-modal-confirm"
              >
                Xác Nhận Xóa
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
export default List