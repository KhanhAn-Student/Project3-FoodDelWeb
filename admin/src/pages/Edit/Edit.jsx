import React, { useEffect, useState } from 'react'
import './Edit.css'
import { assets } from '../../assets/assets'
import axios from "axios"
import { toast } from 'react-toastify'
import { useParams, useNavigate } from 'react-router-dom'

const Edit = ({ url }) => {

    const { id } = useParams();
    const navigate = useNavigate();
    const [image, setImage] = useState(false);
    const [currentImage, setCurrentImage] = useState("");
    const [data, setData] = useState({
        name: "",
        description: "",
        price: "",
        category: "Salad",
    })

    const fetchFoodData = async () => {
        try {
            const response = await axios.get(`${url}/api/food/item/${id}`);
            if (response.data.success) {
                const food = response.data.data;
                setData({
                    name: food.name,
                    description: food.description,
                    price: food.price,
                    category: food.category
                });
                setCurrentImage(food.image);
            } else {
                toast.error("Error fetching food data");
            }
        } catch (error) {
            console.error(error);
            toast.error("Error fetching food data");
        }
    }

    useEffect(() => {
        fetchFoodData();
    }, [id])

    const onChangeHandler = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        setData(data => ({ ...data, [name]: value }))
    }

    const onSubmitHandler = async (event) => {
        event.preventDefault();
        const formData = new FormData();
        formData.append("id", id);
        formData.append("name", data.name)
        formData.append("description", data.description)
        formData.append("price", Number(data.price))
        formData.append("category", data.category)
        if (image) {
            formData.append("image", image)
        }

        const response = await axios.post(`${url}/api/food/update`, formData);
        if (response.data.success) {
            toast.success(response.data.message)
            navigate('/list');
        }
        else {
            toast.error(response.data.message)
        }
    }

    return (
        <div className='edit'>
            <h2>Chỉnh sửa món ăn</h2>
            <form className='flex-col' onSubmit={onSubmitHandler}>
                <div className="edit-img-upload flex-col">
                    <p>Ảnh món ăn</p>
                    <label htmlFor="image">
                        <img src={image ? URL.createObjectURL(image) : `${url}/images/${currentImage}`} alt="" />
                    </label>
                    <input onChange={(e) => setImage(e.target.files[0])} type="file" id="image" hidden />
                </div>
                <div className="edit-product-name flex-col">
                    <p>Tên món</p>
                    <input onChange={onChangeHandler} value={data.name} type="text" name='name' placeholder='Nhập tên món' />
                </div>
                <div className="edit-product-description flex-col">
                    <p>Mô tả món ăn</p>
                    <textarea onChange={onChangeHandler} value={data.description} name="description" rows="6" placeholder='Mô tả chi tiết món ăn' required></textarea>
                </div>
                <div className="edit-category-price">
                    <div className="edit-category flex-col">
                        <p>Danh mục</p>
                        <select onChange={onChangeHandler} name="category" value={data.category}>
                            <option value="Salad">Salad</option>
                            <option value="Rolls">Cuốn</option>
                            <option value="Deserts">Tráng miệng</option>
                            <option value="Sandwich">Bánh mì</option>
                            <option value="Cake">Bánh ngọt</option>
                            <option value="Pure Veg">Thuần chay</option>
                            <option value="Pasta">Cơm</option>
                            <option value="Noodles">Bún</option>
                        </select>
                    </div>
                    <div className="edit-price flex-col">
                        <p>Giá</p>
                        <input onChange={onChangeHandler} value={data.price} type="Number" name='price' placeholder='$20' />
                    </div>
                </div>
                <button type="submit" className='edit-btn'>CẬP NHẬT</button>
            </form>
        </div>
    )
}

export default Edit
