export function logout(req, res)
{
    req.session.destroy(err => {
        if(err)
        {
            return res.status(500).json({
                status: false,
                mess: 'Lỗi khi đăng xuất'
            })
        
        }

        return res.status(200).json({
            status: true,
            mess: 'Đăng xuất thành công'
        })
    })
}