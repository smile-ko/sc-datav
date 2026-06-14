import SeamVirtualScroll from "@/components/seamVirtualScroll";

export default function Charts4() {
  return (
    <SeamVirtualScroll
      rowHeight={50}
      column={[
        { title: "", dataIndex: "value1" },
        { title: "Loại", dataIndex: "value2" },
        { title: "Số lượng (vạn)", dataIndex: "value3" },
        { title: "Giá trị TM (vạn tệ)", dataIndex: "value4" },
      ]}
      data={Array.from({ length: 100 }, (_, k) => ({
        value1: `${k + 1}`,
        value2: `Loại ${k + 1}`,
        value3: (Math.random() * 100).toFixed(2),
        value4: (Math.random() * 1000).toFixed(2),
      }))}
    />
  );
}
