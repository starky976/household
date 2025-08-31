import React from 'react';
import { Link } from 'react-router-dom';

const NoMatch: React.FC = () => {
    return (
        <div style={{ padding: 24, textAlign: 'center' }}>
            <h1>ページが見つかりません (404)</h1>
            <p>お探しのページは存在しないか、移動した可能性があります。</p>
            <p>
                <Link to="/">ホームに戻る</Link>
            </p>
        </div>
    );
};

export default NoMatch;