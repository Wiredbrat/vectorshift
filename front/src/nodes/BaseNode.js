import { Handle, Position } from "reactflow";

export default function BaseNode({
  label,
  color = "#fff",
  inputs = [],
  outputs = [],
  children
}) {
  return (
    <div
      style={{
        minWidth: 200,
        padding: "10px",
        borderRadius: 8,
        border: "1px solid #ccc",
        background: color,
      }}
    >
      <div style={{ fontWeight: 600, marginBottom: 6 }}>{label}</div>

      {/* Custom content from child nodes */}
      {children}

      {/* Auto-render input handles */}
      {inputs.map((inp, i) => (
        <Handle
          key={inp}
          id={inp}
          type="target"
          position={Position.Left}
          style={{ top: 40 + i * 20 }}
        />
      ))}

      {/* Auto-render output handles */}
      {outputs.map((out, i) => (
        <Handle
          key={out}
          id={out}
          type="source"
          position={Position.Right}
          style={{ top: 40 + i * 20 }}
        />
      ))}
    </div>
  );
}
