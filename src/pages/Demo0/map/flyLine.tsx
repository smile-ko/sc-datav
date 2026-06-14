import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useControls } from "leva";
import {
  BufferGeometry,
  CatmullRomCurve3,
  Float32BufferAttribute,
  Vector3,
} from "three";
import { type GeoProjection } from "d3-geo";

import scOutlineData from "@/assets/sc_outline.json";

export default function FlyLine({ projection }: { projection: GeoProjection }) {
  const index = useRef(0); // Vị trí chỉ mục lấy điểm
  const num = useRef(50); // Số lượng điểm lấy từ đường cong
  const geometry = useRef(new BufferGeometry());
  const curve2 = useRef<CatmullRomCurve3>(null);
  const points = useRef<Vector3[]>([]);
  const controls = useControls({
    lineColor: { label: "Màu viền chạy", value: "#ffffff" },
    animation: {
      label: "Hoạt ảnh viền chạy",
      value: true,
    },
  });

  useEffect(() => {
    let v3Arr: Vector3[] = [];

    scOutlineData.features.map((line) => {
      line.geometry.coordinates[0].map((coords) => {
        v3Arr = coords.map((ll) => {
          const [x, y] = projection(ll as [number, number])!;
          return new Vector3(x, -y, 0.49);
        });
      });
    });

    points.current = new CatmullRomCurve3(v3Arr).getSpacedPoints(800);
    index.current = Math.floor((points.current.length - 35) * Math.random()); // Vị trí chỉ mục lấy điểm ngẫu nhiên
    const points2 = points.current.slice(
      index.current,
      index.current + num.current
    ); // Lấy một đoạn từ đường cong

    curve2.current = new CatmullRomCurve3(points2);
    const newPoints2 = curve2.current.getSpacedPoints(200); // Lấy nhiều điểm hơn

    geometry.current.setFromPoints(newPoints2);

    // Mỗi đỉnh tương ứng với dữ liệu phần trăm attributes.percent dùng để kiểm soát kích thước render của điểm
    const half = Math.floor(newPoints2.length / 2);
    const percentArr = newPoints2.map((_, i) =>
      i < half ? i / half : 1 - (i - half) / half
    ); // Dữ liệu attributes.percent

    geometry.current.attributes.percent = new Float32BufferAttribute(
      percentArr,
      1
    );
  }, [projection]);

  useFrame((_, delta) => {
    if (!curve2.current || !controls.animation) return;

    const pts = points.current;
    const total = pts.length;

    index.current = (index.current + 60 * delta) % total;

    const start = Math.floor(index.current);
    const end = start + num.current;

    let segment;

    // ✅ Nếu end vượt quá độ dài mảng, thì nối hai đoạn
    if (end <= total) {
      segment = pts.slice(start, end);
    } else {
      const overflow = end - total;
      segment = pts.slice(start).concat(pts.slice(0, overflow));
    }

    // Cập nhật đường cong và hình học
    curve2.current.points = segment;
    const newPoints2 = curve2.current.getSpacedPoints(200);
    geometry.current.setFromPoints(newPoints2);
  });

  return (
    <object3D position={[0, 0, 0.01]}>
      <points geometry={geometry.current}>
        <pointsMaterial
          transparent
          color={controls.lineColor}
          size={0.2}
          // blending={THREE.AdditiveBlending}
          onBeforeCompile={(shader) => {
            // Khai báo biến attribute trong vertex shader: phần trăm
            shader.vertexShader = shader.vertexShader
              .replace(
                "void main() {",
                "attribute float percent;\nvoid main() {"
              )
              // Điều chỉnh cách tính kích thước render của điểm
              .replace(
                "gl_PointSize = size;",
                "gl_PointSize = percent * size;"
              );

            shader.fragmentShader = shader.fragmentShader.replace(
              "#include <output_fragment>",
              ` 
                #include <output_fragment>
                float r = distance(gl_PointCoord, vec2(0.5));
                float alpha = pow(1.0 - r / 0.5, 6.0);
                gl_FragColor = vec4(gl_FragColor.rgb, gl_FragColor.a * alpha);
                `
            );
          }}
        />
      </points>
    </object3D>
  );
}
