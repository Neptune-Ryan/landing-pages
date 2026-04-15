# 意向客户

## 设计稿

- page1（注册表单）

https://www.figma.com/design/VOzO2yRE4cJ69btZ9W8fcG/%E8%90%A5%E9%94%80%E7%89%A9%E6%96%99-%E6%96%B0%E5%8A%A0%E5%9D%A1%E5%B1%95%E4%BC%9A--Copy-?node-id=6003-610&m=dev

- page2（注册成功页）

https://www.figma.com/design/VOzO2yRE4cJ69btZ9W8fcG/%E8%90%A5%E9%94%80%E7%89%A9%E6%96%99-%E6%96%B0%E5%8A%A0%E5%9D%A1%E5%B1%95%E4%BC%9A--Copy-?node-id=4755-1496&m=dev

## 表单字段

| 字段 | API 字段名 | 必填 | 类型 | 说明 |
|------|-----------|------|------|------|
| First Name | firstName | 是 | 文本 | 名 |
| Last Name | lastName | 是 | 文本 | 姓 |
| Company Email | email | 是 | 邮箱 | 需校验邮箱格式 |
| Designation | position | 是 | 文本 | 职位 |
| Company | company | 否 | 文本 | 公司 |
| Phone | phone | 否 | 电话 | 标注 Optional |
| Company Type | companyTypes | 否 | 多选 | 选项：Shipowner / Charterer / Ship Management Company / Agent / Other，无上限 |

## 请求体

```typescript
type SubmitIntentCustomerReq = {
  /** 名 */
  firstName: string;
  /** 姓 */
  lastName: string;
  /** 邮箱 */
  email: string;
  /** 电话 */
  phone?: string;
  /** 公司 */
  company?: string;
  /** 职位 */
  position?: string;
  /** 船运公司类型多选：Shipowner,Charterer,Ship Management Company,Agent,Other */
  companyTypes?: string[];
};
```

## 交互

- 从 query 中的 `api` 参数拿到 API 接口地址（不需要 token）
- 点击 'CLICK TO REGISTER' 发送请求
- **前端校验**：必填字段未填写时，在对应 form item 底部提示；Company Email 需校验邮箱格式
- **请求过程中**：按钮禁用，文本变成 "SUBMITTING..."
- **判断响应体的 code**：
  - code 0：跳转到 page2（成功页）
  - code 非 0：底部 toast 提示错误信息
- **成功页**：展示注册成功信息，允许返回，无其他操作
- 先实现 mobile 即可
